export type UserRole = "CLIENT" | "RIDER" | "ADMIN";

export interface User {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
}

