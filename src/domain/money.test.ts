import { describe, expect, it } from 'vitest';
import { formatKopecks, sumKnownLineTotals } from './money';

describe('money', () => {
  it('skips null line totals instead of adding zero as a priced line', () => {
    expect(
      sumKnownLineTotals([
        { lineTotalKopecks: 1630400 },
        { lineTotalKopecks: null },
      ]),
    ).toBe(1630400);
  });

  it('formats kopecks as rubles', () => {
    expect(formatKopecks(203800)).toMatch(/2[\s\u00a0\u202f]038/);
  });
});
