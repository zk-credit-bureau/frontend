import { api } from "./client";
import type { ApiResponse } from "@/types/api";
import type { User, NotificationPreferences } from "@/types";

export async function getProfile(): Promise<User> {
  const res = await api.get<ApiResponse<User>>("/users/me");
  return res.data;
}

export async function updateProfile(data: {
  notificationPreferences?: Partial<NotificationPreferences>;
}): Promise<User> {
  const res = await api.patch<ApiResponse<User>>("/users/me", data);
  return res.data;
}
