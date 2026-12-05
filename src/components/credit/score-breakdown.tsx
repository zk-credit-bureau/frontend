"use client";

import { Card } from "@/components/ui/card";

interface ScoreFactor {
  name: string;
  weight: number;
  score: number;
  maxScore: number;
  description: string;
}

interface ScoreBreakdownProps {
  factors: ScoreFactor[];
  className?: string;
}

const factorColors: Record<string, string> = {
  "Payment History": "#10b981",
  "Credit Utilization": "#3b82f6",
  "Account Age": "#8b5cf6",
  "Credit Mix": "#f59e0b",
  "Recent Inquiries": "#ef4444",
};

function ScoreBreakdown({ factors, className = "" }: ScoreBreakdownProps) {
  const totalWeightedScore = factors.reduce(
    (sum, f) => sum + (f.score / f.maxScore) * f.weight,
    0,
  );
  const totalWeight = factors.reduce((sum, f) => sum + f.weight, 0);
  const overallPercent =
    totalWeight > 0 ? (totalWeightedScore / totalWeight) * 100 : 0;

  return (
    <Card className={`p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Score Breakdown
        </h3>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          Overall: {overallPercent.toFixed(0)}%
        </span>
      </div>

      <div className="space-y-4">
        {factors.map((factor) => {
          const percent = (factor.score / factor.maxScore) * 100;
          const color = factorColors[factor.name] ?? "#6b7280";

          return (
            <div key={factor.name}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {factor.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-zinc-400 dark:text-zinc-500">
                    {factor.weight}% weight
                  </span>
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 tabular-nums">
                    {factor.score}/{factor.maxScore}
                  </span>
                </div>
              </div>

              <div className="h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${percent}%`,
                    backgroundColor: color,
                  }}
                />
              </div>

              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                {factor.description}
              </p>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export { ScoreBreakdown, type ScoreBreakdownProps, type ScoreFactor };
