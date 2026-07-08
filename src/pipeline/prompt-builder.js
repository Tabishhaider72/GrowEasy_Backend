import { 
  PROMPT_TEMPLATE, 
  SYSTEM_ROLE, 
  EXTRACTION_RULES, 
  CRM_SCHEMA_RULES, 
  OUTPUT_REQUIREMENTS 
} from '../constants/prompt-template.js';
import { CRM_STATUS } from '../constants/crm-status.js';
import { DATA_SOURCE } from '../constants/data-source.js';
import { CrmFields } from '../shared/types/crm-fields.js';

export class PromptBuilder {
  /**
   * Generates the complete prompt payload required for the AI client.
   * Pure function with no side effects.
   * 
   * @param {Object} batch - The batch object containing records.
   * @returns {Object} An object containing systemPrompt and userPrompt.
   */
  buildPrompt(batch) {
    const systemPrompt = [
      SYSTEM_ROLE,
      EXTRACTION_RULES,
      CRM_SCHEMA_RULES,
      OUTPUT_REQUIREMENTS
    ].join('\n\n');

    if (!batch || !Array.isArray(batch.records)) {
      return {
        systemPrompt,
        userPrompt: ''
      };
    }

    const allowedStatuses = JSON.stringify(Object.values(CRM_STATUS), null, 2);
    const allowedSources = JSON.stringify(Object.values(DATA_SOURCE), null, 2);
    const schema = JSON.stringify(CrmFields, null, 2);
    const records = JSON.stringify(batch.records, null, 2);

    let userPrompt = PROMPT_TEMPLATE.USER;
    userPrompt = userPrompt.replace('{allowedStatuses}', allowedStatuses);
    userPrompt = userPrompt.replace('{allowedSources}', allowedSources);
    userPrompt = userPrompt.replace('{schema}', schema);
    userPrompt = userPrompt.replace('{records}', records);

    return {
      systemPrompt,
      userPrompt
    };
  }
}
