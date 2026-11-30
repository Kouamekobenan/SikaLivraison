"use client";

import * as React from "react";
import { Order } from "../types/order";
import { getRememberedDeliveryCode, ordersApi } from "../lib/api/client";
import { getRealtimeSocket } from "../lib/realtime/channels";

export function useRealtimeOrder(trackingNumberOrId?: string) {
  const [order, setOrder] = React.useState<Order | null>(null);
  const [riderCoords, setRiderCoords] = React.useState<{
    lat: number;
    lng: number;
    updatedAt?: string;
  } | null>(null);
  const [isLoading, setIsLoading] = React.useState<boolean>(Boolean(trackingNumberOrId));
  const [error, setError] = React.useState<string | null>(null);

  const fetchOrder = React.useCallback(async () => {
    if (!trackingNumberOrId) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await ordersApi.track(trackingNumberOrId);
      const localCode = getRememberedDeliveryCode(data.trackingNumber);
      const merged: Order = {
        ...data,
        deliveryCode: data.deliveryCode || localCode || "----",
      };
      setOrder(merged);
      if (data.rider?.currentLat != null && data.rider?.currentLng != null) {
        setRiderCoords({
          lat: data.rider.currentLat,
          lng: data.rider.currentLng,
        });
      }
    } catch (err: any) {
      setError(err?.message || "Commande introuvable.");
    } finally {
      setIsLoading(false);
    }
  }, [trackingNumberOrId]);

  React.useEffect(() => {
    fetchOrder();
  }, [fetchOrder]);

  React.useEffect(() => {
    if (!order?.trackingNumber) return;
    const socket = getRealtimeSocket();
    if (!socket) return;

    socket.emit("order:subscribe", {
      trackingNumber: order.trackingNumber,
      orderId: order.id,
    });

    const handleStatusUpdate = (updated: Order) => {
      if (
        updated.trackingNumber?.toUpperCase() === order.trackingNumber.toUpperCase() ||
        updated.id === order.id
      ) {
        setOrder((prev) => ({
          ...updated,
          deliveryCode:
            updated.deliveryCode ||
            prev?.deliveryCode ||
            getRememberedDeliveryCode(updated.trackingNumber) ||
            "----",
        }));
      }
    };

    const handleLocationUpdate = (loc: {
      trackingNumber?: string;
      orderId?: string;
      lat: number;
      lng: number;
      updatedAt?: string;
    }) => {
      if (
        loc.trackingNumber?.toUpperCase() === order.trackingNumber.toUpperCase() ||
        loc.orderId === order.id
      ) {
        setRiderCoords({
          lat: loc.lat,
          lng: loc.lng,
          updatedAt: loc.updatedAt,
        });
      }
    };

    socket.on("order:status-updated", handleStatusUpdate);
    socket.on("order:rider-location", handleLocationUpdate);

    return () => {
      socket.off("order:status-updated", handleStatusUpdate);
      socket.off("order:rider-location", handleLocationUpdate);
    };
  }, [order?.id, order?.trackingNumber]);

  return { order, riderCoords, isLoading, error, refresh: fetchOrder };
}
