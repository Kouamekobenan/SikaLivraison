import { Rider } from "../types/rider";

export const MOCK_RIDERS: Rider[] = [
  {
    id: "rid-1",
    name: "Ibrahim Koné",
    phone: "+225 07 01 02 03 04",
    vehicleType: "MOTO",
    plateNumber: "8472 HF 01",
    rating: 4.9,
    completedDeliveries: 342,
    isOnline: true,
  },
  {
    id: "rid-2",
    name: "Bakary Diarra",
    phone: "+225 05 55 66 77 88",
    vehicleType: "MOTO",
    plateNumber: "1932 GH 01",
    rating: 4.8,
    completedDeliveries: 189,
    isOnline: true,
  },
  {
    id: "rid-3",
    name: "Alain N'Guessan",
    phone: "+225 01 99 88 77 66",
    vehicleType: "MOTO",
    plateNumber: "5124 JK 01",
    rating: 4.7,
    completedDeliveries: 95,
    isOnline: false,
  },
];

