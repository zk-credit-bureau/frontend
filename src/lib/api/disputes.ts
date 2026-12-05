import { api } from "./client";
import type { ApiResponse, PaginatedResponse } from "@/types/api";
import type { Dispute } from "@/types";

export async function fileDispute(data: {
  subjectAddress: string;
  reason: string;
}): Promise<Dispute> {
  const res = await api.post<ApiResponse<Dispute>>("/disputes", {
    subject_address: data.subjectAddress,
    reason: data.reason,
  });
  return res.data;
}

export async function getDispute(id: string): Promise<Dispute> {
  const res = await api.get<ApiResponse<Dispute>>(`/disputes/${id}`);
  return res.data;
}

export async function listDisputes(
  page = 1,
  perPage = 10,
): Promise<PaginatedResponse<Dispute>> {
  return api.get<PaginatedResponse<Dispute>>(
    `/disputes?page=${page}&per_page=${perPage}`,
  );
}
