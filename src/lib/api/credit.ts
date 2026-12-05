import { api } from "./client";
import type { ApiResponse, PaginatedResponse } from "@/types/api";
import type { CreditReport, CreditAttestation, ScoreHistoryPoint } from "@/types";

export async function getLatestReport(): Promise<CreditReport> {
  const res = await api.get<ApiResponse<CreditReport>>("/credit/report/latest");
  return res.data;
}

export async function getReport(id: string): Promise<CreditReport> {
  const res = await api.get<ApiResponse<CreditReport>>(`/credit/report/${id}`);
  return res.data;
}

export async function listReports(
  page = 1,
  perPage = 10,
): Promise<PaginatedResponse<CreditReport>> {
  return api.get<PaginatedResponse<CreditReport>>(
    `/credit/reports?page=${page}&per_page=${perPage}`,
  );
}

export async function getAttestation(): Promise<CreditAttestation | null> {
  try {
    const res = await api.get<ApiResponse<CreditAttestation>>("/credit/attestation");
    return res.data;
  } catch {
    return null;
  }
}

export async function getScoreHistory(
  months = 12,
): Promise<ScoreHistoryPoint[]> {
  const res = await api.get<ApiResponse<ScoreHistoryPoint[]>>(
    `/credit/history?months=${months}`,
  );
  return res.data;
}

export async function triggerIngestion(): Promise<{ jobId: string }> {
  const res = await api.post<ApiResponse<{ jobId: string }>>("/credit/ingest");
  return res.data;
}
