import { CRM_STATUS } from '../constants/crm-status.js';
import { DATA_SOURCE } from '../constants/data-source.js';

export class CrmValidator {
  /**
   * Validates already-parsed JavaScript objects without transforming structure.
   *
   * @param {Object} payload - Object containing { records: [] }
   * @returns {Object} { validRecords: [], skippedRecords: [] }
   */
  validate(payload) {
    if (!payload || !Array.isArray(payload.records)) {
      return { validRecords: [], skippedRecords: [] };
    }

    const validRecords = [];
    const skippedRecords = [];

    const allowedStatuses = new Set(Object.values(CRM_STATUS));
    const allowedSources = new Set(Object.values(DATA_SOURCE));

    // Basic email RFC-compliant regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Phone regex accepting digits, +, spaces, and -
    const phoneRegex = /^[\d+\-\s]+$/;

    for (const record of payload.records) {
      if (!record || typeof record !== 'object') {
        continue;
      }

      // Copy record to avoid mutating original payload directly
      const validatedRecord = { ...record };

      // Validate CRM Status
      if (validatedRecord.status !== undefined) {
        if (!allowedStatuses.has(validatedRecord.status)) {
          validatedRecord.status = null;
        }
      }

      // Validate Data Source
      if (validatedRecord.source !== undefined) {
        if (!allowedSources.has(validatedRecord.source)) {
          validatedRecord.source = null;
        }
      }

      // Validate Email
      if (validatedRecord.email !== undefined) {
        if (typeof validatedRecord.email !== 'string' || !emailRegex.test(validatedRecord.email)) {
          validatedRecord.email = null;
        }
      }

      // Validate Phone (mobile)
      if (validatedRecord.mobile !== undefined) {
        if (typeof validatedRecord.mobile !== 'string' || !phoneRegex.test(validatedRecord.mobile)) {
          validatedRecord.mobile = null;
        }
      }

      // Validate Date
      if (validatedRecord.date !== undefined) {
        const d = new Date(validatedRecord.date);
        if (isNaN(d.getTime())) {
          validatedRecord.date = null;
        }
      }

      // Skip rule: record is skipped if both email and mobile are invalid/missing
      const hasEmail = typeof validatedRecord.email === 'string' && validatedRecord.email.trim() !== '';
      const hasMobile = typeof validatedRecord.mobile === 'string' && validatedRecord.mobile.trim() !== '';

      if (!hasEmail && !hasMobile) {
        skippedRecords.push({
          reason: 'Both email and phone/mobile are absent or invalid.',
          record: validatedRecord
        });
      } else {
        validRecords.push(validatedRecord);
      }
    }

    return { validRecords, skippedRecords };
  }
}
