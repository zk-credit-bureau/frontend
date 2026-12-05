"use client";

import { useApi } from "./use-api";
import * as creditApi from "@/lib/api/credit";
import * as poolsApi from "@/lib/api/pools";
import * as txApi from "@/lib/api/transactions";
import * as notifApi from "@/lib/api/notifications";
import type {
  CreditReport,
  CreditAttestation,
  ScoreHistoryPoint,
  LendingPool,
  UserPosition,
  Transaction,
  Notification,
} from "@/types";

function useDashboardData() {
  const latestReport = useApi<CreditReport>(
    () => creditApi.getLatestReport(),
    [],
  );

  const attestation = useApi<CreditAttestation | null>(
    () => creditApi.getAttestation(),
    [],
  );

  const scoreHistory = useApi<ScoreHistoryPoint[]>(
    () => creditApi.getScoreHistory(12),
    [],
  );

  const topPools = useApi<LendingPool[]>(
    async () => {
      const res = await poolsApi.listPools(1, 5);
      return res.data;
    },
    [],
  );

  const positions = useApi<UserPosition[]>(
    () => poolsApi.getAllPositions(),
    [],
  );

  const recentTransactions = useApi<Transaction[]>(
    async () => {
      const res = await txApi.listTransactions({ perPage: 5 });
      return res.data;
    },
    [],
  );

  const notifications = useApi<Notification[]>(
    async () => {
      const res = await notifApi.listNotifications(1, 10);
      return res.data;
    },
    [],
  );

  const unreadCount = useApi<number>(() => notifApi.getUnreadCount(), []);

  const isLoading =
    latestReport.loading ||
    attestation.loading ||
    positions.loading;

  return {
    latestReport,
    attestation,
    scoreHistory,
    topPools,
    positions,
    recentTransactions,
    notifications,
    unreadCount,
    isLoading,
  };
}

export { useDashboardData };
