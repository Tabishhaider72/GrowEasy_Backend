import { PipelineRunner } from '../../pipeline/pipeline-runner.js';

export class PipelineService {
  constructor(pipelineRunner = new PipelineRunner()) {
    this.pipelineRunner = pipelineRunner;
  }

  /**
   * Delegates the execution of the CSV import workflow to the Pipeline Runner.
   * No business logic is processed here.
   * 
   * @param {Object} uploadMetadata - Contains the temporary file path.
   * @returns {Promise<Object>} The final aggregated results.
   */
  async runImport(uploadMetadata) {
    return await this.pipelineRunner.run(uploadMetadata);
  }
}
