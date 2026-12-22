import { describe, expect, it } from 'vitest';
import { countPricedItems, formatKopecks, sumKnownLineTotals } from './money';
import { invoiceHref, order } from './order';

describe('order totals', () => {
  it('sums line totals from items to 13178600 kopecks', () => {
    expect(sumKnownLineTotals(order.items)).toBe(13178600);
  });

  it('does not treat a missing line total as zero in the priced count', () => {
    expect(countPricedItems(order.items)).toBe(9);
    expect(order.items[9]?.lineTotalKopecks).toBeNull();
  });

  it('formats rubles with ru-RU grouping', () => {
    expect(formatKopecks(13178600)).toMatch(/131[\s\u00a0\u202f]786/);
    expect(formatKopecks(13178600)).toContain('₽');
  });
});

describe('invoiceHref', () => {
  it('builds the invoice path from BASE_URL', () => {
    expect(invoiceHref('/plasma-online/', 'invoice-demo.pdf')).toBe(
      '/plasma-online/materials/invoice-demo.pdf',
    );
    expect(invoiceHref('/', 'invoice-demo.pdf')).toBe(
      '/materials/invoice-demo.pdf',
    );
  });
});
