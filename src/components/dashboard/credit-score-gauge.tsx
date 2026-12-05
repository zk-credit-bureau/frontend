"use client";

import type { CreditTier } from "@/types";
import { TIER_CONFIG } from "@/lib/constants";

interface CreditScoreGaugeProps {
  tier: CreditTier;
  animated?: boolean;
  size?: number;
  className?: string;
}

function CreditScoreGauge({
  tier,
  animated = true,
  size = 200,
  className = "",
}: CreditScoreGaugeProps) {
  const config = TIER_CONFIG[tier];
  const tierIndex = ["deep-subprime", "subprime", "near-prime", "prime"].indexOf(tier);
  const fillPercent = tier === "unscored" ? 0 : ((tierIndex + 1) / 4) * 100;

  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (fillPercent / 100) * circumference * 0.75;
  const viewBox = `0 0 ${size} ${size}`;
  const center = size / 2;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg width={size} height={size} viewBox={viewBox} className="-rotate-[135deg]">
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="currentColor"
          className="text-zinc-100 dark:text-zinc-800"
          strokeWidth="12"
          strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`}
          strokeLinecap="round"
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={config.color}
          strokeWidth="12"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={
            animated
              ? {
                  transition: "stroke-dashoffset 1s ease-out",
                }
              : undefined
          }
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="text-4xl font-bold"
          style={{ color: config.color }}
        >
          {config.label}
        </span>
        <span className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Credit Tier
        </span>
      </div>
    </div>
  );
}

export { CreditScoreGauge, type CreditScoreGaugeProps };
