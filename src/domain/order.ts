import orderJson from '../data/order.json';
import type { ItemStatus, Order, OrderItem } from './types';

function isItemStatus(value: string): value is ItemStatus {
  return value === 'matched' || value === 'pending';
}

function parseItem(item: (typeof orderJson.items)[number]): OrderItem {
  if (!isItemStatus(item.status)) {
    throw new Error(`Unknown item status: ${item.status}`);
  }

  return {
    ...item,
    status: item.status,
  };
}

export const order: Order = {
  ...orderJson,
  items: orderJson.items.map(parseItem),
};

export function invoiceHref(baseUrl: string, filename: string): string {
  const base = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${base}materials/${filename}`;
}
