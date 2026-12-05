"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PoolStatsGrid } from "@/components/lending/pool-stats-grid";
import { DepositForm } from "@/components/lending/deposit-form";
import { WithdrawForm } from "@/components/lending/withdraw-form";
import { BorrowForm } from "@/components/lending/borrow-form";
import { RepayForm } from "@/components/lending/repay-form";
import { TierBoostInfo } from "@/components/lending/tier-boost-info";
import { Tabs } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { usePool, usePoolStats, usePoolPosition } from "@/hooks/use-pool-data";
import { useWallet } from "@/hooks/use-wallet";
import { useCreditScore } from "@/hooks/use-credit-data";
import * as poolsApi from "@/lib/api/pools";

type ActionTab = "deposit" | "withdraw" | "borrow" | "repay";

export default function PoolDetailPage() {
  const params = useParams<{ id: string }>();
  const [actionTab, setActionTab] = useState<ActionTab>("deposit");
  const pool = usePool(params.id);
  const stats = usePoolStats(params.id);
  const position = usePoolPosition(params.id);
  const { balance } = useWallet();
  const score = useCreditScore();

  if (pool.loading || stats.loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton key={i} className="h-20 rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-96 rounded-xl" />
      </div>
    );
  }

  if (!pool.data) {
    return (
      <div className="text-center py-16">
        <p className="text-zinc-500 dark:text-zinc-400">Pool not found</p>
      </div>
    );
  }

  const p = pool.data;
  const tier = score.data?.tier ?? "unscored";
  const baseLtvBps = p.baseLtvBps ?? 6000;
  const tierBoostBps = p.tierBoosts?.[tier] ?? 0;
  const hasPosition =
    position.data &&
    (BigInt(position.data.deposited) > 0n ||
      BigInt(position.data.borrowed) > 0n);

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Lending", href: "/lending" },
          { label: p.name },
        ]}
      />

      <PageHeader
        title={p.name}
        description={`${p.asset ?? "XLM"} lending pool with credit tier boost`}
      />

      <div className="space-y-6">
        {stats.data && <PoolStatsGrid stats={stats.data} />}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Tabs
              tabs={[
                { key: "deposit", label: "Deposit" },
                { key: "withdraw", label: "Withdraw" },
                { key: "borrow", label: "Borrow" },
                { key: "repay", label: "Repay" },
              ]}
              activeKey={actionTab}
              onChange={(key) => setActionTab(key as ActionTab)}
              className="mb-4"
            />

            {actionTab === "deposit" && (
              <DepositForm
                poolId={params.id}
                poolName={p.name}
                depositApy={p.depositApy}
                walletBalance={balance ?? "0"}
                onDeposit={(amount) => poolsApi.deposit(params.id, amount)}
              />
            )}

            {actionTab === "withdraw" && (
              <WithdrawForm
                poolId={params.id}
                poolName={p.name}
                depositedBalance={position.data?.deposited ?? "0"}
                earnedInterest={position.data?.earnedInterest ?? "0"}
                onWithdraw={(amount) => poolsApi.withdraw(params.id, amount)}
              />
            )}

            {actionTab === "borrow" && (
              <BorrowForm
                poolId={params.id}
                poolName={p.name}
                borrowApy={p.borrowApy}
                collateralValue={position.data?.deposited ?? "0"}
                currentDebt={position.data?.borrowed ?? "0"}
                baseLtvBps={baseLtvBps}
                tierBoostBps={tierBoostBps}
                tier={tier}
                onBorrow={(amount) => poolsApi.borrow(params.id, amount)}
              />
            )}

            {actionTab === "repay" && (
              <RepayForm
                poolId={params.id}
                poolName={p.name}
                outstandingDebt={position.data?.borrowed ?? "0"}
                walletBalance={balance ?? "0"}
                onRepay={(amount) => poolsApi.repay(params.id, amount)}
              />
            )}
          </div>

          <div>
            <TierBoostInfo
              currentTier={tier}
              baseLtvBps={baseLtvBps}
              tierBoostBps={tierBoostBps}
            />
          </div>
        </div>
      </div>
    </>
  );
}
