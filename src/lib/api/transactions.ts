import { api } from "./client";
import type { ApiResponse, PaginatedResponse } from "@/types/api";
import type { Transaction, TransactionType } from "@/types";

interface ListTransactionsParams {
  page?: number;
  perPage?: number;
  type?: TransactionType;
  status?: "pending" | "confirmed" | "failed";
}

export async function listTransactions(
  params: ListTransactionsParams = {},
): Promise<PaginatedResponse<Transaction>> {
  const { page = 1, perPage = 20, type, status } = params;
  const searchParams = new URLSearchParams({
    page: String(page),
    per_page: String(perPage),
  });
  if (type) searchParams.set("type", type);
  if (status) searchParams.set("status", status);

  return api.get<PaginatedResponse<Transaction>>(
    `/transactions?${searchParams.toString()}`,
  );
}

export async function getTransaction(id: string): Promise<Transaction> {
  const res = await api.get<ApiResponse<Transaction>>(`/transactions/${id}`);
  return res.data;
}
