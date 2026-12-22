import type {
  DemoState,
  PaymentStatus,
  ProcessingStage,
  Scenario,
  StageMark,
  VisibleStage,
} from '../domain/types';

export const DEMO_STATES: readonly DemoState[] = [
  'accepted',
  'matching',
  'clarification',
  'offer_ready',
  'paid',
];

export const DEFAULT_DEMO_STATE: DemoState = 'matching';

export const PROCESSING_STAGES: readonly ProcessingStage[] = [
  'accepted',
  'matching',
  'clarification',
  'offer_ready',
];

export const PAYMENT_STATUSES: readonly PaymentStatus[] = [
  'not_issued',
  'unpaid',
  'paid',
];

export const PAYMENT_LABELS: Record<PaymentStatus, string> = {
  not_issued: 'Счёт ещё не выставлен',
  unpaid: 'Не оплачено',
  paid: 'Оплачено',
};

export const TRANSITIONS = {
  accepted: { advance: 'matching' },
  matching: { clarify: 'clarification', complete: 'offer_ready' },
  clarification: { submit: 'matching' },
  offer_ready: { pay: 'paid' },
  paid: { ship: 'paid' },
} as const;

export const SCENARIOS: Record<DemoState, Scenario> = {
  accepted: {
    id: 'accepted',
    processing: 'accepted',
    payment: 'not_issued',
    headline: 'Заявка принята',
    happening: 'Заявка получена, цены ещё не подобраны.',
    next: 'Подберём товары и подготовим предложение.',
    buyerAction: null,
    needsAttention: false,
    offerMode: 'hidden',
    totalKind: 'none',
    showInvoice: false,
    invoiceHint: 'Счёт появится после подбора позиций.',
    showClarificationForm: false,
    unmatchedPendingItem: false,
  },
  matching: {
    id: 'matching',
    processing: 'matching',
    payment: 'unpaid',
    headline: 'Идёт подбор товаров',
    happening: 'Подобрано 9 из 10 позиций.',
    next: 'Подберём последнюю и зафиксируем предложение.',
    buyerAction: null,
    needsAttention: false,
    offerMode: 'matching',
    totalKind: 'preliminary',
    showInvoice: true,
    invoiceHint: 'Счёт выставлен на уже оценённые позиции.',
    showClarificationForm: false,
    unmatchedPendingItem: false,
  },
  clarification: {
    id: 'clarification',
    processing: 'clarification',
    payment: 'unpaid',
    headline: 'Нужен ваш ответ',
    happening: 'По позиции 10 нужны ваши данные.',
    next: 'После ответа вернёмся к подбору.',
    buyerAction: 'Ответьте на уточнение по позиции 10.',
    needsAttention: true,
    offerMode: 'matching',
    totalKind: 'preliminary',
    showInvoice: true,
    invoiceHint: 'Счёт выставлен на уже оценённые позиции.',
    showClarificationForm: true,
    unmatchedPendingItem: false,
  },
  offer_ready: {
    id: 'offer_ready',
    processing: 'offer_ready',
    payment: 'unpaid',
    headline: 'Предложение готово, ждём оплату',
    happening: 'Предложение окончательное, позицию 10 подобрать не удалось.',
    next: 'После оплаты — отгрузка.',
    buyerAction: 'Оплатите счёт, если согласны с предложением.',
    needsAttention: true,
    offerMode: 'final',
    totalKind: 'final',
    showInvoice: true,
    invoiceHint: 'Счёт соответствует окончательному предложению.',
    showClarificationForm: false,
    unmatchedPendingItem: true,
  },
  paid: {
    id: 'paid',
    processing: 'offer_ready',
    payment: 'paid',
    headline: 'Оплата получена',
    happening: 'Предложение оплачено.',
    next: 'Отгрузка.',
    buyerAction: null,
    needsAttention: false,
    offerMode: 'final',
    totalKind: 'final',
    showInvoice: true,
    invoiceHint: 'Счёт сохранён для ваших документов.',
    showClarificationForm: false,
    unmatchedPendingItem: true,
  },
};

export function isDemoState(value: string | null): value is DemoState {
  return DEMO_STATES.some((state) => state === value);
}

export function readDemoState(search: string): DemoState {
  const value = new URLSearchParams(search).get('state');
  return isDemoState(value) ? value : DEFAULT_DEMO_STATE;
}

export function nextStateAfterClarification(): DemoState {
  return TRANSITIONS.clarification.submit;
}

export function nextStateAfterPayment(): DemoState {
  return TRANSITIONS.offer_ready.pay;
}

const VISIBLE_STAGE_LABELS: Record<VisibleStage['id'], string> = {
  accepted: 'Заявка принята',
  matching: 'Подбор товаров',
  offer_ready: 'Предложение',
  shipping: 'Отгрузка',
};

export function visibleStages(scenario: Scenario): VisibleStage[] {
  const marks = stageMarks(scenario);
  return (Object.keys(VISIBLE_STAGE_LABELS) as VisibleStage['id'][]).map(
    (id) => ({
      id,
      label: VISIBLE_STAGE_LABELS[id],
      mark: marks[id],
    }),
  );
}

function stageMarks(
  scenario: Scenario,
): Record<VisibleStage['id'], StageMark> {
  if (scenario.processing === 'accepted') {
    return {
      accepted: 'current',
      matching: 'upcoming',
      offer_ready: 'upcoming',
      shipping: 'upcoming',
    };
  }

  if (
    scenario.processing === 'matching' ||
    scenario.processing === 'clarification'
  ) {
    return {
      accepted: 'done',
      matching: 'current',
      offer_ready: 'upcoming',
      shipping: 'upcoming',
    };
  }

  if (scenario.payment === 'paid') {
    return {
      accepted: 'done',
      matching: 'done',
      offer_ready: 'done',
      shipping: 'current',
    };
  }

  return {
    accepted: 'done',
    matching: 'done',
    offer_ready: 'current',
    shipping: 'upcoming',
  };
}
