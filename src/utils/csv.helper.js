import fs from 'fs';
import { parse } from 'csv-parse';
import { logger } from '../configs/logger.js';
import { AppError } from '../shared/errors/AppError.js';
import { MESSAGES } from '../constants/messages.js';

export const csvHelper = {
  parseCsvFile: (filePath) => {
    return new Promise((resolve, reject) => {
      const records = [];
      let totalRows = 0;

      const parser = parse({
        columns: true,
        skip_empty_lines: true,
        trim: false,
        skip_records_with_error: true
      });

      parser.on('readable', function() {
        let record;
        while ((record = parser.read()) !== null) {
          totalRows++;
          
          const isRowEmpty = Object.values(record).every(
            val => val === null || val === undefined || (typeof val === 'string' && val.trim() === '')
          );
          
          if (!isRowEmpty) {
            records.push(record);
          }
        }
      });

      parser.on('skip', (err) => {
        totalRows++;
        logger.warn(`Skipped malformed row: ${err.message}`);
      });

      parser.on('error', function(err) {
        reject(new AppError(MESSAGES.ERROR_CSV_PARSE_FAILED, 500, err.message));
      });

      parser.on('end', function() {
        resolve({
          totalRows,
          parsedRows: records.length,
          records
        });
      });

      const stream = fs.createReadStream(filePath);
      
      stream.on('error', (err) => {
        if (err.code === 'ENOENT') {
          reject(new AppError(MESSAGES.ERROR_FILE_NOT_FOUND, 404));
        } else {
          reject(new AppError(MESSAGES.ERROR_FILE_READ_FAILED, 500, err.message));
        }
      });

      stream.pipe(parser);
    });
  }
};
