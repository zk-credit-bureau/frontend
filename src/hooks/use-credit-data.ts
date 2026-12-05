"use client";

import { useApi } from "./use-api";
import * as creditApi from "@/lib/api/credit";
import type {
  CreditReport,
  CreditAttestation,
  ScoreHistoryPoint,
} from "@/types";

function useCreditScore() {
  return useApi<{ score: number; tier: string; lastUpdated: string }>(
    () => creditApi.getScore(),
    [],
  );
}

function useLatestReport() {
  return useApi<CreditReport>(() => creditApi.getLatestReport(), []);
}

function useCreditReport(id: string) {
  return useApi<CreditReport>(() => creditApi.getReport(id), [id]);
}

function useCreditReports(page: number, perPage: number = 10) {
  return useApi(() => creditApi.getReports(page, perPage), [page, perPage]);
}

function useAttestation() {
  return useApi<CreditAttestation | null>(
    () => creditApi.getAttestation(),
    [],
  );
}

function useScoreHistory(months: number = 12) {
  return useApi<ScoreHistoryPoint[]>(
    () => creditApi.getScoreHistory(months),
    [months],
  );
}

function useScoreFactors() {
  return useApi<
    Array<{
      name: string;
      weight: number;
      score: number;
      maxScore: number;
      description: string;
    }>
  >(() => creditApi.getScoreFactors(), []);
}

function useDataSources() {
  return useApi<
    Array<{
      id: string;
      name: string;
      type: string;
      weight: number;
      active: boolean;
      lastSync: string | null;
    }>
  >(() => creditApi.getDataSources(), []);
}

export {
  useCreditScore,
  useLatestReport,
  useCreditReport,
  useCreditReports,
  useAttestation,
  useScoreHistory,
  useScoreFactors,
  useDataSources,
};
