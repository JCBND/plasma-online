const rubFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatKopecks(kopecks: number): string {
  return rubFormatter.format(kopecks / 100);
}

export function sumKnownLineTotals(
  items: ReadonlyArray<{ lineTotalKopecks: number | null }>,
): number {
  return items.reduce((sum, item) => {
    if (item.lineTotalKopecks === null) {
      return sum;
    }
    return sum + item.lineTotalKopecks;
  }, 0);
}

export function countPricedItems(
  items: ReadonlyArray<{ lineTotalKopecks: number | null }>,
): number {
  return items.filter((item) => item.lineTotalKopecks !== null).length;
}
