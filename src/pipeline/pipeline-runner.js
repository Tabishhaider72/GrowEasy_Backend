import { CsvService } from '../modules/csv/csv.service.js';
import { Normalizer } from './normalizer.js';
import { RecordFilter } from './record-filter.js';
import { BatchBuilder } from './batch-builder.js';
import { PromptBuilder } from './prompt-builder.js';
import { AiClient } from './ai-client.js';
import { ResponseBuilder } from './response-builder.js';
import { CrmValidator } from './crm-validator.js';
import { env } from '../configs/env.js';
import { AppError } from '../shared/errors/AppError.js';
import { MESSAGES } from '../constants/messages.js';

export class PipelineRunner {
  /**
   * Initializes the Pipeline Runner with all necessary modules.
   * Utilizes Dependency Injection with default instantiations.
   */
  constructor(
    csvService = new CsvService(),
    normalizer = new Normalizer(),
    recordFilter = new RecordFilter(),
    batchBuilder = new BatchBuilder(),
    promptBuilder = new PromptBuilder(),
    aiClient = new AiClient(),
    responseBuilder = new ResponseBuilder(),
    crmValidator = new CrmValidator()
  ) {
    this.csvService = csvService;
    this.normalizer = normalizer;
    this.recordFilter = recordFilter;
    this.batchBuilder = batchBuilder;
    this.promptBuilder = promptBuilder;
    this.aiClient = aiClient;
    this.responseBuilder = responseBuilder;
    this.crmValidator = crmValidator;
  }

  /**
   * Orchestrates the complete CSV import workflow.
   * 
   * @param {Object} uploadMetadata - Contains temporaryPath of the uploaded CSV.
   * @returns {Promise<Object>} Aggregated import results.
   */
  async run(uploadMetadata) {
    // 1. CSV Parser
    const parsedData = await this.csvService.parse(uploadMetadata.temporaryPath);
    const rawRecords = parsedData.records;

    // Validate Row Count
    const maxRows = parseInt(env.MAX_CSV_ROWS, 10);
    if (rawRecords.length > maxRows) {
      const err = new AppError(MESSAGES.ERROR_CSV_ROW_LIMIT_EXCEEDED, 400, {
        maxRows,
        receivedRows: rawRecords.length
      });
      err.name = 'CSV_ROW_LIMIT_EXCEEDED';
      throw err;
    }

    // 2. Data Normalizer
    const normalizedRecords = this.normalizer.normalizeRecords(rawRecords);

    // 3. Record Filter
    const filteredRecords = this.recordFilter.filterRecords(normalizedRecords);

    // 4. Batch Builder
    const batches = this.batchBuilder.buildBatches(filteredRecords);

    const finalRecords = [];
    const finalSkipped = [];

    // Process batches sequentially
    for (const batch of batches) {
      // 5. Prompt Builder
      const prompts = this.promptBuilder.buildPrompt(batch);

      // 6. Gemini Client
      const rawResponse = await this.aiClient.generateResponse(prompts, batch.batchNumber);

      // 7. Response Builder
      const jsonPayload = this.responseBuilder.buildResponse(rawResponse);

      // 8. CRM Validator
      const validationResult = this.crmValidator.validate(jsonPayload);

      // Merge Results
      finalRecords.push(...validationResult.validRecords);
      finalSkipped.push(...validationResult.skippedRecords);
    }

    return {
      totalImported: finalRecords.length,
      totalSkipped: finalSkipped.length,
      records: finalRecords,
      skipped: finalSkipped
    };
  }
}
