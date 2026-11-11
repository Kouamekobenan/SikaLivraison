import { LocationPoint } from "./location";
import { OrderStatus } from "../config/order-status";
import { PaymentDetails } from "./payment";
import { Rider } from "./rider";

export interface Order {
  id: string;
  trackingNumber: string;
  category: string;
  status: OrderStatus;
  
  // 3 distinct roles / positions
  customerId: string;
  customerName: string;
  customerPhone: string;
  
  pickup: LocationPoint;
  dropoff: LocationPoint;
  
  packageDetails: {
    title: string;
    description?: string;
    isFragile?: boolean;
    urgent?: boolean;
  };
  
  rider?: Rider;
  
  pricing: {
    distanceKm: number;
    estimatedMinutes: number;
    priceXOF: number;
  };
  
  payment: PaymentDetails;
  
  // Security 4-digit code provided to destination
  deliveryCode: string;
  
  createdAt: string;
  updatedAt: string;
}

