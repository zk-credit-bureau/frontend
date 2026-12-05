import { api } from "./client";
import type { ApiResponse, PaginatedResponse, ProofRequest } from "@/types/api";

export async function requestProof(): Promise<ProofRequest> {
  const res = await api.post<ApiResponse<ProofRequest>>("/proofs/generate");
  return res.data;
}

export async function getProof(id: string): Promise<ProofRequest> {
  const res = await api.get<ApiResponse<ProofRequest>>(`/proofs/${id}`);
  return res.data;
}

export async function listProofs(
  page = 1,
  perPage = 10,
): Promise<PaginatedResponse<ProofRequest>> {
  return api.get<PaginatedResponse<ProofRequest>>(
    `/proofs?page=${page}&per_page=${perPage}`,
  );
}

export async function retryProof(id: string): Promise<ProofRequest> {
  const res = await api.post<ApiResponse<ProofRequest>>(`/proofs/${id}/retry`);
  return res.data;
}
