import { describe, expect, it } from 'vitest';
import {
  nextStateAfterClarification,
  nextStateAfterPayment,
  readDemoState,
  SCENARIOS,
} from '../status/scenarios';

describe('demo states', () => {
  it('keeps processing and payment as independent fields', () => {
    expect(SCENARIOS.paid.processing).toBe('offer_ready');
    expect(SCENARIOS.paid.payment).toBe('paid');
    expect(SCENARIOS.offer_ready.processing).toBe('offer_ready');
    expect(SCENARIOS.offer_ready.payment).toBe('unpaid');
  });

  it('returns matching after a clarification answer', () => {
    expect(nextStateAfterClarification()).toBe('matching');
  });

  it('returns paid after a simulated payment', () => {
    expect(nextStateAfterPayment()).toBe('paid');
  });

  it('falls back to matching for an unknown state', () => {
    expect(readDemoState('?state=unknown')).toBe('matching');
    expect(readDemoState('')).toBe('matching');
    expect(readDemoState('?state=paid')).toBe('paid');
  });
});
