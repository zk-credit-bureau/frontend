"use client";

import { PageHeader } from "@/components/layout/page-header";
import { CreditScoreCard } from "@/components/dashboard/credit-score-card";
import { QuickStats, type StatItem } from "@/components/dashboard/quick-stats";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { LendingSummary } from "@/components/dashboard/lending-summary";
import { AttestationStatus } from "@/components/dashboard/attestation-status";
import { PoolOverview } from "@/components/dashboard/pool-overview";
import { ScoreHistoryChart } from "@/components/dashboard/score-history-chart";
import { FullPageSpinner } from "@/components/ui/spinner";
import { useDashboardData } from "@/hooks/use-dashboard-data";
import { formatCompactNumber, daysUntil, formatHealthFactor } from "@/lib/format";

export default function DashboardPage() {
  const {
    latestReport,
    attestation,
    scoreHistory,
    topPools,
    positions,
    recentTransactions,
    isLoading,
  } = useDashboardData();

  if (isLoading) {
    return <FullPageSpinner />;
  }

  const tier = latestReport.data?.tier ?? "unscored";
  const proofStatus = attestation.data
    ? daysUntil(attestation.data.expiresAt) > 0
      ? "verified"
      : "expired"
    : "none";

  const totalDeposited = positions.data?.reduce(
    (sum, p) => sum + BigInt(p.deposited),
    0n,
  ) ?? 0n;
  const totalBorrowed = positions.data?.reduce(
    (sum, p) => sum + BigInt(p.borrowed),
    0n,
  ) ?? 0n;
  const netPosition = totalDeposited - totalBorrowed;

  const minHealth = positions.data?.length
    ? Math.min(...positions.data.map((p) => p.healthFactor))
    : Infinity;

  const stats: StatItem[] = [
    {
      label: "Active Credit Lines",
      value: String(positions.data?.filter((p) => BigInt(p.borrowed) > 0n).length ?? 0),
      icon: "credit-lines",
    },
    {
      label: "Total Borrowed",
      value: `${formatCompactNumber(Number(totalBorrowed) / 1e7)} XLM`,
      icon: "borrowed",
    },
    {
      label: "Health Factor",
      value: minHealth === Infinity ? "N/A" : formatHealthFactor(minHealth),
      icon: "health",
    },
    {
      label: "Proof Expiry",
      value: attestation.data
        ? `${daysUntil(attestation.data.expiresAt)} days`
        : "No proof",
      icon: "expiry",
    },
  ];

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Overview of your credit standing and lending positions"
      />

      <div className="space-y-6">
        <QuickStats stats={stats} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <CreditScoreCard
            tier={tier}
            lastUpdated={latestReport.data?.createdAt ?? null}
            proofStatus={proofStatus as "verified" | "expired" | "none"}
            className="lg:col-span-1"
          />
          <ScoreHistoryChart
            history={scoreHistory.data ?? []}
            className="lg:col-span-2"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <LendingSummary
            totalDeposited={totalDeposited.toString()}
            totalBorrowed={totalBorrowed.toString()}
            netPosition={netPosition.toString()}
            healthFactor={minHealth === Infinity ? 999 : minHealth}
            className="lg:col-span-1"
          />
          <AttestationStatus
            attestation={attestation.data ?? null}
            className="lg:col-span-1"
          />
          <PoolOverview
            pools={topPools.data ?? []}
            className="lg:col-span-1"
          />
        </div>

        <RecentActivity
          transactions={recentTransactions.data ?? []}
        />
      </div>
    </>
  );
}
