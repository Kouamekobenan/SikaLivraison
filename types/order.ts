import { LocationPoint } from "./location";
import { OrderStatus } from "../config/order-status";
import { PaymentDetails } from "./payment";
import { Rider } from "./rider";

export interface Order {
  id: string;
  trackingNumber: string;
  category: string;
  status: OrderStatus;

  customerId?: string | null;
  customerName: string;
  customerPhone: string;

  pickup: LocationPoint & {
    busCompany?: string | null;
    waybillCode?: string | null;
  };
  dropoff: LocationPoint;

  packageDetails: {
    title: string;
    description?: string | null;
    isFragile?: boolean;
    urgent?: boolean;
    prescriptionUrl?: string | null;
    estimatedItemCostXOF?: number | null;
  };

  rider?: Rider;

  pricing: {
    distanceKm: number;
    estimatedMinutes: number;
    priceXOF: number;
    riderEarningsXOF?: number;
    platformCommissionXOF?: number;
  };

  payment?: PaymentDetails;

  deliveryCode?: string;

  review?: {
    id: string;
    rating: number;
    comment?: string | null;
  } | null;

  createdAt: string;
  updatedAt: string;
}
