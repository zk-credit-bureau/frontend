"use client";

import type { ScoreHistoryPoint, CreditTier } from "@/types";
import { TIER_CONFIG } from "@/lib/constants";
import { Card, CardHeader, CardBody } from "@/components/ui/card";

interface ScoreHistoryChartProps {
  history: ScoreHistoryPoint[];
  className?: string;
}

const tierOrder: CreditTier[] = ["unscored", "deep-subprime", "subprime", "near-prime", "prime"];
const tierY = (tier: CreditTier) => tierOrder.indexOf(tier);

function ScoreHistoryChart({ history, className = "" }: ScoreHistoryChartProps) {
  if (history.length === 0) {
    return (
      <Card className={className}>
        <CardHeader title="Score History" />
        <CardBody className="text-center py-8 text-sm text-zinc-500 dark:text-zinc-400">
          No history available yet
        </CardBody>
      </Card>
    );
  }

  const width = 600;
  const height = 200;
  const padding = { top: 20, right: 20, bottom: 30, left: 80 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const points = history.map((p, i) => ({
    x: padding.left + (i / Math.max(1, history.length - 1)) * chartW,
    y: padding.top + chartH - (tierY(p.tier) / 4) * chartH,
    tier: p.tier,
    date: p.date,
  }));

  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const latestTier = history[history.length - 1]?.tier ?? "unscored";
  const color = TIER_CONFIG[latestTier].color;

  return (
    <Card className={className}>
      <CardHeader title="Score History" description="Credit tier over time" />
      <CardBody>
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
          {tierOrder.slice(1).map((tier, i) => {
            const y = padding.top + chartH - ((i + 1) / 4) * chartH;
            return (
              <g key={tier}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={width - padding.right}
                  y2={y}
                  className="stroke-zinc-100 dark:stroke-zinc-800"
                  strokeWidth={1}
                />
                <text
                  x={padding.left - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-zinc-400 dark:fill-zinc-500 text-[10px]"
                >
                  {TIER_CONFIG[tier].label}
                </text>
              </g>
            );
          })}

          <path
            d={pathD}
            fill="none"
            stroke={color}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={4}
              fill={TIER_CONFIG[p.tier].color}
              className="stroke-white dark:stroke-zinc-900"
              strokeWidth={2}
            />
          ))}

          {points.filter((_, i) => i % Math.max(1, Math.floor(points.length / 6)) === 0 || i === points.length - 1).map((p, i) => (
            <text
              key={i}
              x={p.x}
              y={height - 5}
              textAnchor="middle"
              className="fill-zinc-400 dark:fill-zinc-500 text-[10px]"
            >
              {new Date(p.date).toLocaleDateString("en-US", { month: "short" })}
            </text>
          ))}
        </svg>
      </CardBody>
    </Card>
  );
}

export { ScoreHistoryChart, type ScoreHistoryChartProps };
