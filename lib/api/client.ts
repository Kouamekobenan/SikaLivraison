import { Order } from "../../types/order";

function resolveApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL || "";
  const isLocalConfigured =
    !configured ||
    configured.includes("localhost") ||
    configured.includes("127.0.0.1");

  // Côté navigateur en développement ou partage de port mobile :
  // passer par "/api/v1" (proxy Next.js sur le même port 3000) évite l'échec "localhost:3001" sur téléphone.
  if (typeof window !== "undefined" && isLocalConfigured) {
    return "/api/v1";
  }

  return configured || "http://127.0.0.1:3001/api/v1";
}

export const API_BASE_URL = resolveApiBaseUrl();

const ACCESS_TOKEN_KEY = "findliv_access_token";
const REFRESH_TOKEN_KEY = "findliv_refresh_token";
const USER_STORAGE_KEY = "findliv_user";
const RECENT_ORDERS_KEY = "findliv_recent_tracking";

export class ApiError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 500) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
  }
}

export function getStoredAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getStoredRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function storeSessionTokens(accessToken: string, refreshToken: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
}

export function clearStoredSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_STORAGE_KEY);
}

export function rememberTrackingAndCode(trackingNumber: string, deliveryCode?: string) {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(RECENT_ORDERS_KEY);
    const parsed: Record<string, { deliveryCode?: string; savedAt: string }> = raw
      ? JSON.parse(raw)
      : {};
    parsed[trackingNumber.toUpperCase()] = {
      deliveryCode,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(RECENT_ORDERS_KEY, JSON.stringify(parsed));
  } catch {
    // ignore storage quota errors
  }
}

export function getRememberedDeliveryCode(trackingNumber: string): string | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    const raw = localStorage.getItem(RECENT_ORDERS_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw);
    return parsed?.[trackingNumber.toUpperCase()]?.deliveryCode;
  } catch {
    return undefined;
  }
}

let refreshPromise: Promise<string | null> | null = null;

async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs = 10000
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...options,
      signal: options.signal ?? controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

async function tryRefreshAccessToken(): Promise<string | null> {
  const refreshToken = getStoredRefreshToken();
  if (!refreshToken) return null;

  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const res = await fetchWithTimeout(`${API_BASE_URL}/auth/refresh`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refreshToken }),
        });
        if (!res.ok) {
          clearStoredSession();
          return null;
        }
        const data = await res.json();
        if (data?.accessToken && data?.refreshToken) {
          storeSessionTokens(data.accessToken, data.refreshToken);
          if (data.user && typeof window !== "undefined") {
            localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
          }
          return data.accessToken as string;
        }
        return null;
      } catch {
        return null;
      } finally {
        refreshPromise = null;
      }
    })();
  }

  return refreshPromise;
}

export async function apiRequest<T = any>(
  path: string,
  options: RequestInit & { skipAuthRefresh?: boolean } = {}
): Promise<T> {
  const token = getStoredAccessToken();
  const headers = new Headers(options.headers || {});
  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  let response = await fetchWithTimeout(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 401 && token && !options.skipAuthRefresh) {
    const newAccessToken = await tryRefreshAccessToken();
    if (newAccessToken) {
      headers.set("Authorization", `Bearer ${newAccessToken}`);
      response = await fetchWithTimeout(`${API_BASE_URL}${path}`, {
        ...options,
        headers,
      });
    }
  }

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const rawMsg =
      typeof data === "object" && data !== null && "message" in data
        ? (data as any).message
        : "Une erreur est survenue lors de la communication avec le serveur.";
    const formatted = Array.isArray(rawMsg) ? rawMsg.join(" • ") : String(rawMsg);
    throw new ApiError(formatted, response.status);
  }

  return data as T;
}

// ============================================================================
// DOMAIN API SERVICES
// ============================================================================

export const authApi = {
  requestOtp: (payload: { phone: string; name?: string; role?: "CLIENT" | "RIDER" }) =>
    apiRequest<{
      message: string;
      phone: string;
      expiresInSeconds: number;
      devOtpCode?: string;
    }>("/auth/request-otp", {
      method: "POST",
      body: JSON.stringify(payload),
      skipAuthRefresh: true,
    }),

  verifyOtp: (payload: {
    phone: string;
    code: string;
    name?: string;
    role?: "CLIENT" | "RIDER";
  }) =>
    apiRequest<{
      accessToken: string;
      refreshToken: string;
      expiresIn: number;
      user: any;
    }>("/auth/verify-otp", {
      method: "POST",
      body: JSON.stringify(payload),
      skipAuthRefresh: true,
    }),

  adminLogin: (payload: { email: string; password: string }) =>
    apiRequest<{
      accessToken: string;
      refreshToken: string;
      user: any;
    }>("/auth/admin/login", {
      method: "POST",
      body: JSON.stringify(payload),
      skipAuthRefresh: true,
    }),

  getMe: () => apiRequest<any>("/auth/me"),

  updateMe: (payload: { name?: string; email?: string; avatarUrl?: string }) =>
    apiRequest<any>("/auth/me", {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  logout: (refreshToken?: string | null) =>
    apiRequest<{ message: string }>("/auth/logout", {
      method: "POST",
      body: JSON.stringify({ refreshToken: refreshToken || undefined }),
      skipAuthRefresh: true,
    }),
};

export const catalogApi = {
  listCategories: () => apiRequest<any[]>("/catalog/categories"),
  listZones: (city?: string) =>
    apiRequest<any[]>(`/catalog/zones${city ? `?city=${encodeURIComponent(city)}` : ""}`),
  estimatePrice: (payload: {
    categorySlug: string;
    pickupZone: string;
    dropoffZone: string;
    pickupLat?: number;
    pickupLng?: number;
    dropoffLat?: number;
    dropoffLng?: number;
    isUrgent?: boolean;
    isFragile?: boolean;
  }) =>
    apiRequest<{
      categoryId: string;
      categorySlug: string;
      categoryName: string;
      distanceKm: number;
      estimatedMinutes: number;
      priceXOF: number;
      platformCommissionXOF: number;
      riderEarningsXOF: number;
      breakdown: Record<string, number>;
    }>("/catalog/estimate", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};

export const ordersApi = {
  create: (payload: any) =>
    apiRequest<Order & { payment?: { redirectUrl?: string } }>("/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  listMy: (filter: "ALL" | "ACTIVE" | "DONE" = "ALL") =>
    apiRequest<{ meta: any; items: Order[] }>(`/orders/my?filter=${filter}`),

  track: (trackingNumber: string) =>
    apiRequest<Order>(`/orders/track/${encodeURIComponent(trackingNumber)}`),

  getById: (id: string) => apiRequest<Order>(`/orders/${encodeURIComponent(id)}`),

  cancel: (id: string, reason?: string) =>
    apiRequest<Order>(`/orders/${encodeURIComponent(id)}/cancel`, {
      method: "POST",
      body: JSON.stringify({ reason }),
    }),

  review: (id: string, payload: { rating: number; comment?: string }) =>
    apiRequest<any>(`/orders/${encodeURIComponent(id)}/review`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  listSavedAddresses: () => apiRequest<any[]>("/orders/saved-addresses"),
};

export const ridersApi = {
  onboarding: (payload: {
    fullName?: string;
    vehicleType: "MOTO" | "VOITURE" | "VELO";
    vehicleModel: string;
    plateNumber: string;
    primaryZone: string;
    whatsappPhone?: string;
  }) =>
    apiRequest<any>("/riders/onboarding", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getDashboard: () => apiRequest<any>("/riders/me/dashboard"),

  listDocuments: () => apiRequest<any[]>("/riders/me/documents"),

  submitDocument: (payload: {
    type: "CNI" | "DRIVER_LICENSE" | "VEHICLE_REGISTRATION" | "INSURANCE";
    fileUrl: string;
    documentNumber?: string;
    expiresAt?: string;
  }) =>
    apiRequest<any>("/riders/me/documents", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  updateAvailability: (payload: { isOnline: boolean; lat?: number; lng?: number }) =>
    apiRequest<any>("/riders/me/availability", {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  updateLocation: (payload: { lat: number; lng: number }) =>
    apiRequest<any>("/riders/me/location", {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  listAvailableMissions: (zone?: string) =>
    apiRequest<Order[]>(
      `/riders/missions/available${zone ? `?zone=${encodeURIComponent(zone)}` : ""}`
    ),

  listActiveMissions: () => apiRequest<Order[]>("/riders/missions/active"),

  listHistory: () =>
    apiRequest<{ meta: any; items: Order[] }>("/riders/missions/history"),

  acceptMission: (orderId: string) =>
    apiRequest<Order>(`/riders/missions/${encodeURIComponent(orderId)}/accept`, {
      method: "POST",
    }),

  updateMissionStatus: (
    orderId: string,
    payload: {
      status: "PICKUP_IN_PROGRESS" | "PICKED_UP" | "DELIVERY_IN_PROGRESS";
      note?: string;
      pickupProofUrl?: string;
    }
  ) =>
    apiRequest<Order>(`/riders/missions/${encodeURIComponent(orderId)}/status`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),

  completeDelivery: (
    orderId: string,
    payload: { deliveryCode: string; deliveryProofUrl?: string }
  ) =>
    apiRequest<Order>(`/riders/missions/${encodeURIComponent(orderId)}/deliver`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getEarnings: () => apiRequest<any>("/riders/me/earnings"),

  requestPayout: (payload: {
    amountXOF: number;
    channel: "WAVE" | "ORANGE" | "MTN" | "MOOV" | "DJAMO" | "JEKO";
    destinationPhone: string;
  }) =>
    apiRequest<any>("/riders/me/payouts", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  settleCash: (payload: {
    amountXOF: number;
    channel: "WAVE" | "ORANGE" | "MTN" | "MOOV" | "DJAMO" | "JEKO";
  }) =>
    apiRequest<{ redirectUrl?: string; reference: string }>("/riders/me/settle-cash", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};

export const adminApi = {
  getStats: () => apiRequest<any>("/admin/stats"),
  listUsers: (role?: string) =>
    apiRequest<any>(`/admin/users${role ? `?role=${encodeURIComponent(role)}` : ""}`),
  toggleUserActive: (userId: string, isActive: boolean) =>
    apiRequest<any>(`/admin/users/${encodeURIComponent(userId)}/status`, {
      method: "PATCH",
      body: JSON.stringify({ isActive }),
    }),
  listOtpCodes: (activeOnly = false) =>
    apiRequest<any[]>(`/admin/otp-codes${activeOnly ? "?activeOnly=true" : ""}`),
  listOrders: (status?: string) =>
    apiRequest<{ meta: any; items: Order[] }>(
      `/admin/orders${status ? `?status=${encodeURIComponent(status)}` : ""}`
    ),
  assignRider: (orderId: string, riderId: string) =>
    apiRequest<Order>(`/admin/orders/${encodeURIComponent(orderId)}/assign-rider`, {
      method: "PATCH",
      body: JSON.stringify({ riderId }),
    }),
  listRiders: () => apiRequest<any[]>("/admin/riders"),
  verifyRider: (
    riderId: string,
    payload: { status: "VERIFIED" | "REJECTED" | "SUSPENDED"; rejectionReason?: string }
  ) =>
    apiRequest<any>(`/admin/riders/${encodeURIComponent(riderId)}/verify`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  reviewDocument: (
    docId: string,
    payload: { status: "APPROVED" | "REJECTED"; rejectionReason?: string }
  ) =>
    apiRequest<any>(`/admin/riders/documents/${encodeURIComponent(docId)}/review`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  listPayouts: (status?: string) =>
    apiRequest<any[]>(
      `/admin/payouts${status ? `?status=${encodeURIComponent(status)}` : ""}`
    ),
  processPayout: (
    payoutId: string,
    payload: {
      status: "COMPLETED" | "REJECTED";
      externalRef?: string;
      rejectionReason?: string;
    }
  ) =>
    apiRequest<any>(`/admin/payouts/${encodeURIComponent(payoutId)}/process`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  listDisputes: () => apiRequest<any[]>("/admin/disputes"),
  resolveDispute: (
    disputeId: string,
    payload: { status: "RESOLVED" | "REJECTED" | "UNDER_REVIEW"; resolution: string }
  ) =>
    apiRequest<any>(`/admin/disputes/${encodeURIComponent(disputeId)}/resolve`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  listAuditLogs: () => apiRequest<any[]>("/admin/audit-logs"),
  updatePricingRules: (payload: Record<string, number>) =>
    apiRequest<any>("/admin/pricing-rules", {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
  listCategories: () => apiRequest<any[]>("/admin/categories"),
  upsertCategory: (payload: {
    slug: string;
    name: string;
    description: string;
    basePrice: number;
    icon?: string;
    badge?: string;
    highlight?: string;
    isActive?: boolean;
  }) =>
    apiRequest<any>("/admin/categories", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
