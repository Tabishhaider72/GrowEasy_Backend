export class Normalizer {
  /**
   * Normalizes an array of parsed CSV records.
   * Performs trimming, NFC normalization, and removes empty values.
   * Does not mutate the original array.
   * 
   * @param {Array<Object>} records - Raw parsed CSV records.
   * @returns {Array<Object>} Normalized records.
   */
  normalizeRecords(records) {
    if (!Array.isArray(records)) {
      return [];
    }

    return records.map(record => {
      const normalizedRecord = {};
      
      for (const [key, value] of Object.entries(record)) {
        if (value === null || value === undefined) {
          continue;
        }

        let cleanValue = value;
        
        if (typeof cleanValue === 'string') {
          cleanValue = cleanValue.trim().normalize('NFC');
        }

        if (cleanValue !== '') {
          normalizedRecord[key] = cleanValue;
        }
      }

      return normalizedRecord;
    });
  }
}
