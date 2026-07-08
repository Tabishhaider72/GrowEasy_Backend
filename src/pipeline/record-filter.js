export class RecordFilter {
  /**
   * Filters out completely empty records from an array of normalized CSV records.
   * Keeps any record that contains at least one property.
   * Does not mutate the original array.
   *
   * @param {Array<Object>} records - The normalized CSV records.
   * @returns {Array<Object>} A new array containing only records with at least one property.
   */
  filterRecords(records) {
    if (!Array.isArray(records)) {
      return [];
    }

    return records.filter(record => {
      if (!record || typeof record !== 'object') {
        return false;
      }
      
      // A record is kept if it has at least one property
      return Object.keys(record).length > 0;
    });
  }
}
