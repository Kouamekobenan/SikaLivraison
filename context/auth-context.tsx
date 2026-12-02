"use client";

import * as React from "react";
import {
  authApi,
  clearStoredSession,
  getStoredAccessToken,
  getStoredRefreshToken,
  storeSessionTokens,
} from "../lib/api/client";
import { disconnectRealtimeSocket } from "../lib/realtime/channels";
import { User } from "../types/user";

export interface AuthUser extends User {
  email?: string | null;
  riderProfile?: {
    id: string;
    vehicleType: "MOTO" | "VOITURE" | "VELO";
    vehicleModel?: string | null;
    plateNumber?: string | null;
    primaryZone?: string | null;
    verificationStatus: string;
    isOnline: boolean;
    rating: number;
    completedDeliveries: number;
    walletBalanceXOF: number;
    cashOnHandXOF: number;
  } | null;
}

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  setSession: (params: {
    accessToken: string;
    refreshToken: string;
    user: AuthUser;
  }) => void;
  refreshProfile: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextValue | undefined>(undefined);

const USER_STORAGE_KEY = "findliv_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);

  const refreshProfile = React.useCallback(async () => {
    const token = getStoredAccessToken();
    if (!token) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const me = await authApi.getMe();
      setUser(me);
      if (typeof window !== "undefined") {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(me));
      }
    } catch {
      clearStoredSession();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  React.useEffect(() => {
    const token = getStoredAccessToken();
    if (!token) {
      clearStoredSession();
      setUser(null);
      setIsLoading(false);
      return;
    }

    if (typeof window !== "undefined") {
      const cached = localStorage.getItem(USER_STORAGE_KEY);
      if (cached) {
        try {
          setUser(JSON.parse(cached));
          // Affiche immédiatement le profil en cache pendant la vérification serveur
          setIsLoading(false);
        } catch {
          // ignore
        }
      }
    }

    const safetyTimer = setTimeout(() => {
      setIsLoading(false);
    }, 6000);

    refreshProfile().finally(() => clearTimeout(safetyTimer));
    return () => clearTimeout(safetyTimer);
  }, [refreshProfile]);

  const setSession = React.useCallback(
    (params: { accessToken: string; refreshToken: string; user: AuthUser }) => {
      storeSessionTokens(params.accessToken, params.refreshToken);
      setUser(params.user);
      if (typeof window !== "undefined") {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(params.user));
      }
    },
    []
  );

  const logout = React.useCallback(async () => {
    const refreshToken = getStoredRefreshToken();
    try {
      await authApi.logout(refreshToken);
    } catch {
      // ignore network failure during logout
    } finally {
      clearStoredSession();
      disconnectRealtimeSocket();
      setUser(null);
    }
  }, []);

  const value = React.useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticated: Boolean(user),
      setSession,
      refreshProfile,
      logout,
    }),
    [user, isLoading, setSession, refreshProfile, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
}
