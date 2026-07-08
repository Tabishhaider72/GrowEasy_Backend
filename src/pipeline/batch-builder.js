import { BATCH_SIZE } from '../constants/batch-size.js';

export class BatchBuilder {
  /**
   * Splits an array of records into configurable batches.
   * Does not mutate the original array.
   *
   * @param {Array<Object>} records - The normalized and filtered CSV records.
   * @returns {Array<Object>} An array of batches containing metadata and records.
   */
  buildBatches(records) {
    if (!Array.isArray(records) || records.length === 0) {
      return [];
    }

    const batches = [];
    const totalBatches = Math.ceil(records.length / BATCH_SIZE);

    for (let i = 0; i < totalBatches; i++) {
      const startIndex = i * BATCH_SIZE;
      const endIndex = startIndex + BATCH_SIZE;
      const batchRecords = records.slice(startIndex, endIndex);

      batches.push({
        batchNumber: i + 1,
        totalBatches: totalBatches,
        records: batchRecords
      });
    }

    return batches;
  }
}
