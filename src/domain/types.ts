export type ProcessingStage =
  | 'accepted'
  | 'matching'
  | 'clarification'
  | 'offer_ready';

export type PaymentStatus = 'not_issued' | 'unpaid' | 'paid';

export type DemoState =
  | 'accepted'
  | 'matching'
  | 'clarification'
  | 'offer_ready'
  | 'paid';

export type ItemStatus = 'matched' | 'pending';

export type OrderItem = {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: ItemStatus;
};

export type Payer = {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
};

export type Invoice = {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
};

export type Order = {
  number: string;
  paymentStatus: string;
  processedCount: number;
  totalCount: number;
  currency: string;
  totalKopecks: number;
  payer: Payer;
  invoice: Invoice;
  items: OrderItem[];
  processingNote: string;
};

export type TotalKind = 'none' | 'preliminary' | 'final';

export type OfferMode = 'hidden' | 'matching' | 'final';

export type StageMark = 'done' | 'current' | 'upcoming';

export type VisibleStage = {
  id: 'accepted' | 'matching' | 'offer_ready' | 'shipping';
  label: string;
  mark: StageMark;
};

export type Scenario = {
  id: DemoState;
  processing: ProcessingStage;
  payment: PaymentStatus;
  headline: string;
  happening: string;
  passed: string;
  next: string;
  buyerAction: string | null;
  needsAttention: boolean;
  offerMode: OfferMode;
  totalKind: TotalKind;
  showInvoice: boolean;
  invoiceHint: string | null;
  showClarificationForm: boolean;
  unmatchedPendingItem: boolean;
};

export type CabinetItem = {
  id: number;
  clientName: string;
  quantity: number;
  unit: string;
  supplierName: string | null;
  supplierSku: string | null;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  offerLabel: string;
  priceLabel: string | null;
  lineTotalLabel: string | null;
};

export type CabinetView = {
  orderNumber: string;
  scenario: Scenario;
  paymentLabel: string;
  processedCount: number;
  totalCount: number;
  evaluatedLabel: string;
  totalKopecks: number | null;
  totalCaption: string;
  items: CabinetItem[];
  stages: VisibleStage[];
  invoiceHref: string | null;
  invoiceNumber: string;
  invoiceNote: string;
  payer: Payer;
};
