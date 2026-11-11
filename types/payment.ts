export type PaymentMethod = "CASH" | "WAVE" | "ORANGE_MONEY" | "MTN_MOMO";
export type PaymentStatus = "PENDING" | "PAID" | "REFUNDED";

export interface PaymentDetails {
  method: PaymentMethod;
  status: PaymentStatus;
  amount: number;
  deliveryFee: number;
}

