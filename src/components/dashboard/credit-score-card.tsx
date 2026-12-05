"use client";

import type { CreditTier } from "@/types";
import { Card, CardBody } from "@/components/ui/card";
import { CreditScoreGauge } from "./credit-score-gauge";
import { TierBadgeDetailed } from "./tier-badge";
import { formatDate } from "@/lib/format";

interface CreditScoreCardProps {
  tier: CreditTier;
  lastUpdated: string | null;
  proofStatus: "verified" | "expired" | "none";
  className?: string;
}

function CreditScoreCard({
  tier,
  lastUpdated,
  proofStatus,
  className = "",
}: CreditScoreCardProps) {
  return (
    <Card variant="elevated" className={className}>
      <CardBody className="flex flex-col items-center py-8">
        <CreditScoreGauge tier={tier} />

        <div className="mt-4 flex flex-col items-center gap-3">
          <TierBadgeDetailed tier={tier} />

          <div className="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
            {lastUpdated && (
              <span>Last updated: {formatDate(lastUpdated)}</span>
            )}
            <span
              className={`
                inline-flex items-center gap-1
                ${
                  proofStatus === "verified"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : proofStatus === "expired"
                      ? "text-amber-600 dark:text-amber-400"
                      : "text-zinc-400"
                }
              `}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  proofStatus === "verified"
                    ? "bg-emerald-500"
                    : proofStatus === "expired"
                      ? "bg-amber-500"
                      : "bg-zinc-400"
                }`}
              />
              {proofStatus === "verified"
                ? "Proof Verified"
                : proofStatus === "expired"
                  ? "Proof Expired"
                  : "No Proof"}
            </span>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

export { CreditScoreCard, type CreditScoreCardProps };
