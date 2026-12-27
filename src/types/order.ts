export type OrderStageId =
  | 'received'
  | 'sourcing'
  | 'ready'
  | 'fulfillment'
  | 'shipped';

export type PaymentStatusId =
  | 'not_invoiced'
  | 'unpaid'
  | 'awaiting_payment'
  | 'paid';

export type OrderItemStatus = 'matched' | 'pending';

export interface OrderPayer {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
}

export interface OrderInvoice {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
}

export interface OrderItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: OrderItemStatus;
  /** True when the line values are simulated for a demo stage beyond order.json */
  isSimulated?: boolean;
}

export interface RawOrderData {
  number: string;
  paymentStatus: PaymentStatusId;
  processedCount: number;
  totalCount: number;
  currency: string;
  totalKopecks: number;
  payer: OrderPayer;
  invoice: OrderInvoice;
  items: OrderItem[];
  processingNote: string;
}

export interface BuyerActionInfo {
  required: boolean;
  label: string;
  detail: string;
}

export interface InvoicePresentation {
  available: boolean;
  isPreliminary: boolean;
  label: string;
  helperText: string;
}

export interface StageScenario {
  id: OrderStageId;
  stepIndex: number;
  shortLabel: string;
  label: string;
  demoTabLabel: string;
  isSourceData: boolean;
  paymentStatus: PaymentStatusId;
  paymentLabel: string;
  paymentHelper: string;
  headline: string;
  description: string;
  buyerAction: BuyerActionInfo;
  nextStep: string;
  invoiceState: InvoicePresentation;
  updatedLabel: string;
  items: OrderItem[];
  processedCount: number;
  totalCount: number;
  totalKopecks: number | null;
  totalCaption: string;
  totalExplanation: string | null;
  totalIsPreliminary: boolean;
  hasSimulatedItems: boolean;
}
