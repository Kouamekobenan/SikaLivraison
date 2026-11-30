import { io, Socket } from "socket.io-client";
import { getStoredAccessToken } from "../api/client";

export const SOCKET_BASE_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:3001";

let socketInstance: Socket | null = null;
let lastTokenUsed: string | null = null;

export function getRealtimeSocket(): Socket | null {
  if (typeof window === "undefined") return null;

  const token = getStoredAccessToken();
  if (socketInstance && lastTokenUsed !== token) {
    socketInstance.disconnect();
    socketInstance = null;
  }

  if (!socketInstance) {
    lastTokenUsed = token;
    socketInstance = io(`${SOCKET_BASE_URL}/realtime`, {
      transports: ["websocket", "polling"],
      auth: token ? { token } : undefined,
      autoConnect: true,
      reconnectionAttempts: 10,
    });
  }

  return socketInstance;
}

export function disconnectRealtimeSocket() {
  if (socketInstance) {
    socketInstance.disconnect();
    socketInstance = null;
    lastTokenUsed = null;
  }
}
