import { io, Socket } from "socket.io-client";
import { getStoredAccessToken } from "../api/client";

function resolveSocketConfig(): {
  url: string;
  transports: ("websocket" | "polling")[];
} {
  const configured = process.env.NEXT_PUBLIC_SOCKET_URL || "";
  const isLocalConfigured =
    !configured ||
    configured.includes("localhost") ||
    configured.includes("127.0.0.1");

  if (typeof window !== "undefined" && isLocalConfigured) {
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1") {
      return {
        url: "http://localhost:3001/realtime",
        transports: ["websocket", "polling"],
      };
    }
    // Sur mobile (IP locale ou tunnel de partage de port), passer par l'origine courante (port 3000)
    return {
      url: `${window.location.origin}/realtime`,
      transports: ["polling", "websocket"],
    };
  }

  return {
    url: `${configured || "http://localhost:3001"}/realtime`,
    transports: ["websocket", "polling"],
  };
}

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
    const { url, transports } = resolveSocketConfig();
    socketInstance = io(url, {
      transports,
      auth: token ? { token } : undefined,
      autoConnect: true,
      reconnectionAttempts: 5,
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
