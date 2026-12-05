"use client";

import { useApi } from "./use-api";
import * as poolsApi from "@/lib/api/pools";
import type { LendingPool, UserPosition } from "@/types";

function usePools(page: number = 1, perPage: number = 10) {
  return useApi(
    async () => {
      const res = await poolsApi.listPools(page, perPage);
      return res;
    },
    [page, perPage],
  );
}

function usePool(poolId: string) {
  return useApi<LendingPool>(
    () => poolsApi.getPool(poolId),
    [poolId],
  );
}

function usePoolPosition(poolId: string) {
  return useApi<UserPosition | null>(
    () => poolsApi.getPosition(poolId),
    [poolId],
  );
}

function useAllPositions() {
  return useApi<UserPosition[]>(
    () => poolsApi.getAllPositions(),
    [],
  );
}

function usePoolStats(poolId: string) {
  return useApi<{
    totalDeposits: string;
    totalBorrows: string;
    utilizationRate: number;
    depositApy: number;
    borrowApy: number;
    activeBorrowers: number;
    activeDepositors: number;
  }>(() => poolsApi.getPoolStats(poolId), [poolId]);
}

export { usePools, usePool, usePoolPosition, useAllPositions, usePoolStats };
