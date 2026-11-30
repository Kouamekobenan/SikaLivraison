export type PaymentMethod =
  | "CASH"
  | "JEKO"
  | "WAVE"
  | "ORANGE_MONEY"
  | "MTN_MOMO";

export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

export interface PaymentDetails {
  id?: string;
  reference?: string;
  method: PaymentMethod;
  jekoChannel?: string | null;
  payerSide?: "PICKUP" | "DROPOFF";
  status: PaymentStatus;
  amount: number;
  deliveryFee: number;
  redirectUrl?: string | null;
}
