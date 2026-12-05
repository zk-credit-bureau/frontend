import { api } from "./client";
import type { ApiResponse, PaginatedResponse } from "@/types/api";
import type { Notification } from "@/types";

export async function listNotifications(
  page = 1,
  perPage = 20,
): Promise<PaginatedResponse<Notification>> {
  return api.get<PaginatedResponse<Notification>>(
    `/notifications?page=${page}&per_page=${perPage}`,
  );
}

export async function getUnreadCount(): Promise<number> {
  const res = await api.get<ApiResponse<{ count: number }>>(
    "/notifications/unread-count",
  );
  return res.data.count;
}

export async function markRead(id: string): Promise<void> {
  await api.patch(`/notifications/${id}/read`);
}

export async function markAllRead(): Promise<void> {
  await api.post("/notifications/read-all");
}
