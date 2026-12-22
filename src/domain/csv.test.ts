import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  csvRowsToRecords,
  emptyToNull,
  emptyToNullNumber,
  parseCsv,
} from './csv';
import { order } from './order';

const csvPath = resolve(process.cwd(), 'docs/positions.csv');

describe('positions.csv', () => {
  it('strips BOM and keeps commas inside quoted names', () => {
    const raw = readFileSync(csvPath);
    expect(raw[0]).toBe(0xef);
    expect(raw[1]).toBe(0xbb);
    expect(raw[2]).toBe(0xbf);

    const rows = parseCsv(raw.toString('utf8'));
    expect(rows[0]?.[0]).toBe('id');
    expect(rows[1]?.[1]).toBe(
      'Труба НПВХ для наружной канализации SN4 Ду110, 3 м',
    );
    expect(rows[1]?.[2]).toBe('Труба ПВХ Sinikon DN110×3,2 SN4, 3000 мм');
  });

  it('matches every position in src/data/order.json', () => {
    const records = csvRowsToRecords(
      parseCsv(readFileSync(csvPath, 'utf8')),
    );

    expect(records).toHaveLength(order.items.length);

    records.forEach((record, index) => {
      const item = order.items[index];
      expect(item).toBeDefined();
      if (item === undefined) {
        return;
      }

      expect(Number(record.id)).toBe(item.id);
      expect(record.clientName).toBe(item.clientName);
      expect(emptyToNull(record.supplierName ?? '')).toBe(item.supplierName);
      expect(emptyToNull(record.supplierSku ?? '')).toBe(item.supplierSku);
      expect(Number(record.quantity)).toBe(item.quantity);
      expect(record.unit).toBe(item.unit);
      expect(emptyToNullNumber(record.unitPriceKopecks ?? '')).toBe(
        item.unitPriceKopecks,
      );
      expect(emptyToNullNumber(record.lineTotalKopecks ?? '')).toBe(
        item.lineTotalKopecks,
      );
      expect(emptyToNull(record.shippingEta ?? '')).toBe(item.shippingEta);
      expect(record.status).toBe(item.status);
    });
  });
});
