"use client";

import { useState, useCallback } from "react";
import { useApi } from "./use-api";
import * as txApi from "@/lib/api/transactions";
import type { Transaction } from "@/types";

interface TransactionFilters {
  type?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
}

function useTransactions(
  page: number,
  perPage: number = 20,
  filters?: TransactionFilters,
) {
  return useApi<{ data: Transaction[]; total: number; totalPages: number }>(
    () =>
      txApi.listTransactions({
        page,
        perPage,
        type: filters?.type,
        status: filters?.status,
        startDate: filters?.startDate,
        endDate: filters?.endDate,
        search: filters?.search,
      }),
    [page, perPage, JSON.stringify(filters)],
  );
}

function useTransaction(id: string) {
  return useApi<Transaction>(() => txApi.getTransaction(id), [id]);
}

function useTransactionFilters() {
  const [filters, setFilters] = useState<TransactionFilters>({});
  const [page, setPage] = useState(1);

  const updateFilter = useCallback(
    (key: keyof TransactionFilters, value: string | undefined) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
      setPage(1);
    },
    [],
  );

  const clearFilters = useCallback(() => {
    setFilters({});
    setPage(1);
  }, []);

  return { filters, page, setPage, updateFilter, clearFilters };
}

export { useTransactions, useTransaction, useTransactionFilters };
export type { TransactionFilters };
