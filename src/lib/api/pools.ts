import { api } from "./client";
import type { ApiResponse, PaginatedResponse } from "@/types/api";
import type { LendingPool, UserPosition } from "@/types";

export async function listPools(
  page = 1,
  perPage = 20,
): Promise<PaginatedResponse<LendingPool>> {
  return api.get<PaginatedResponse<LendingPool>>(
    `/pools?page=${page}&per_page=${perPage}`,
  );
}

export async function getPool(id: string): Promise<LendingPool> {
  const res = await api.get<ApiResponse<LendingPool>>(`/pools/${id}`);
  return res.data;
}

export async function getUserPosition(
  poolId: string,
): Promise<UserPosition | null> {
  try {
    const res = await api.get<ApiResponse<UserPosition>>(
      `/pools/${poolId}/position`,
    );
    return res.data;
  } catch {
    return null;
  }
}

export async function getAllPositions(): Promise<UserPosition[]> {
  const res = await api.get<ApiResponse<UserPosition[]>>("/pools/positions");
  return res.data;
}

export async function deposit(
  poolId: string,
  amount: string,
): Promise<{ transactionHash: string }> {
  const res = await api.post<ApiResponse<{ transactionHash: string }>>(
    `/pools/${poolId}/deposit`,
    { amount },
  );
  return res.data;
}

export async function withdraw(
  poolId: string,
  amount: string,
): Promise<{ transactionHash: string }> {
  const res = await api.post<ApiResponse<{ transactionHash: string }>>(
    `/pools/${poolId}/withdraw`,
    { amount },
  );
  return res.data;
}

export async function borrow(
  poolId: string,
  amount: string,
): Promise<{ transactionHash: string }> {
  const res = await api.post<ApiResponse<{ transactionHash: string }>>(
    `/pools/${poolId}/borrow`,
    { amount },
  );
  return res.data;
}

export async function repay(
  poolId: string,
  amount: string,
): Promise<{ transactionHash: string }> {
  const res = await api.post<ApiResponse<{ transactionHash: string }>>(
    `/pools/${poolId}/repay`,
    { amount },
  );
  return res.data;
}
