import { invoiceHref } from './order';
import { countPricedItems, formatKopecks, sumKnownLineTotals } from './money';
import type {
  CabinetItem,
  CabinetView,
  OfferMode,
  Order,
  OrderItem,
  Scenario,
} from './types';
import { PAYMENT_LABELS, visibleStages } from '../status/scenarios';

const PENDING_PRICE = 'Подбираем, цена появится позже';
const UNMATCHED_OFFER = 'Подобрать не удалось';
const HIDDEN_OFFER = 'Предложение появится позже';

export function buildCabinetView(
  order: Order,
  scenario: Scenario,
  baseUrl: string,
): CabinetView {
  const items = order.items.map((item) =>
    toCabinetItem(item, scenario.offerMode, scenario.unmatchedPendingItem),
  );
  const pricedCount =
    scenario.offerMode === 'hidden' ? 0 : countPricedItems(order.items);
  const totalKopecks =
    scenario.totalKind === 'none' ? null : sumKnownLineTotals(order.items);

  return {
    orderNumber: order.number,
    scenario,
    paymentLabel: PAYMENT_LABELS[scenario.payment],
    processedCount: pricedCount,
    totalCount: order.totalCount,
    evaluatedLabel: `Оценено ${pricedCount} из ${order.totalCount}`,
    totalKopecks,
    totalCaption: totalCaption(scenario, pricedCount, order.totalCount),
    items,
    stages: visibleStages(scenario),
    invoiceHref: scenario.showInvoice
      ? invoiceHref(baseUrl, order.invoice.filename)
      : null,
    invoiceNumber: order.invoice.number,
    invoiceNote: order.invoice.note,
    payer: order.payer,
  };
}

function totalCaption(
  scenario: Scenario,
  pricedCount: number,
  totalCount: number,
): string {
  if (scenario.totalKind === 'none') {
    return 'Итог появится после подбора позиций.';
  }
  if (scenario.totalKind === 'preliminary') {
    return `Итог предварительный: оценено ${pricedCount} из ${totalCount}, сумма ещё может измениться.`;
  }
  return `Итог окончательный по ${pricedCount} из ${totalCount} позиций.`;
}

function toCabinetItem(
  item: OrderItem,
  offerMode: OfferMode,
  unmatchedPendingItem: boolean,
): CabinetItem {
  if (offerMode === 'hidden') {
    return {
      id: item.id,
      clientName: item.clientName,
      quantity: item.quantity,
      unit: item.unit,
      supplierName: null,
      supplierSku: null,
      unitPriceKopecks: null,
      lineTotalKopecks: null,
      shippingEta: null,
      offerLabel: HIDDEN_OFFER,
      priceLabel: null,
      lineTotalLabel: null,
    };
  }

  const unmatched = item.lineTotalKopecks === null && unmatchedPendingItem;

  return {
    id: item.id,
    clientName: item.clientName,
    quantity: item.quantity,
    unit: item.unit,
    supplierName: item.supplierName,
    supplierSku: item.supplierSku,
    unitPriceKopecks: item.unitPriceKopecks,
    lineTotalKopecks: item.lineTotalKopecks,
    shippingEta: item.shippingEta,
    offerLabel: unmatched
      ? UNMATCHED_OFFER
      : (item.supplierName ?? PENDING_PRICE),
    priceLabel:
      item.unitPriceKopecks === null
        ? unmatched
          ? UNMATCHED_OFFER
          : PENDING_PRICE
        : formatKopecks(item.unitPriceKopecks),
    lineTotalLabel:
      item.lineTotalKopecks === null
        ? unmatched
          ? UNMATCHED_OFFER
          : PENDING_PRICE
        : formatKopecks(item.lineTotalKopecks),
  };
}
