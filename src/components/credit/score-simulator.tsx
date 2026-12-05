"use client";

import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Factor {
  name: string;
  weight: number;
  min: number;
  max: number;
  defaultValue: number;
}

const defaultFactors: Factor[] = [
  { name: "Payment History", weight: 35, min: 0, max: 100, defaultValue: 80 },
  { name: "Credit Utilization", weight: 30, min: 0, max: 100, defaultValue: 50 },
  { name: "Account Age", weight: 15, min: 0, max: 100, defaultValue: 60 },
  { name: "Credit Mix", weight: 10, min: 0, max: 100, defaultValue: 70 },
  { name: "Recent Inquiries", weight: 10, min: 0, max: 100, defaultValue: 90 },
];

function scoreToTier(score: number): { name: string; color: string } {
  if (score >= 750) return { name: "Prime", color: "#10b981" };
  if (score >= 650) return { name: "Near Prime", color: "#3b82f6" };
  if (score >= 550) return { name: "Subprime", color: "#f59e0b" };
  if (score >= 300) return { name: "Deep Subprime", color: "#ef4444" };
  return { name: "Unscored", color: "#6b7280" };
}

function ScoreSimulator({ className = "" }: { className?: string }) {
  const [values, setValues] = useState<Record<string, number>>(
    Object.fromEntries(defaultFactors.map((f) => [f.name, f.defaultValue])),
  );

  const projectedScore = useMemo(() => {
    const totalWeight = defaultFactors.reduce((s, f) => s + f.weight, 0);
    const weightedSum = defaultFactors.reduce(
      (s, f) => s + ((values[f.name] ?? f.defaultValue) / 100) * f.weight,
      0,
    );
    const normalized = weightedSum / totalWeight;
    return Math.round(300 + normalized * 550);
  }, [values]);

  const tier = scoreToTier(projectedScore);

  function handleSliderChange(factorName: string, value: number) {
    setValues((prev) => ({ ...prev, [factorName]: value }));
  }

  function handleReset() {
    setValues(
      Object.fromEntries(defaultFactors.map((f) => [f.name, f.defaultValue])),
    );
  }

  return (
    <Card className={`p-6 ${className}`}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Score Simulator
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Adjust factors to see how they affect your projected tier
          </p>
        </div>
        <button
          onClick={handleReset}
          className="text-xs text-indigo-500 hover:text-indigo-600 font-medium"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {defaultFactors.map((factor) => {
            const val = values[factor.name] ?? factor.defaultValue;
            return (
              <div key={factor.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {factor.name}
                    <span className="text-xs text-zinc-400 ml-1">
                      ({factor.weight}%)
                    </span>
                  </label>
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 tabular-nums">
                    {val}/100
                  </span>
                </div>
                <input
                  type="range"
                  min={factor.min}
                  max={factor.max}
                  value={val}
                  onChange={(e) =>
                    handleSliderChange(factor.name, Number(e.target.value))
                  }
                  className="w-full h-2 rounded-full appearance-none cursor-pointer bg-zinc-200 dark:bg-zinc-700 accent-indigo-500"
                />
              </div>
            );
          })}
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl bg-zinc-50 dark:bg-zinc-800/50 p-6">
          <div className="text-sm text-zinc-500 dark:text-zinc-400 mb-2">
            Projected Score
          </div>
          <div
            className="text-5xl font-bold tabular-nums mb-2"
            style={{ color: tier.color }}
          >
            {projectedScore}
          </div>
          <Badge
            variant={
              projectedScore >= 750
                ? "success"
                : projectedScore >= 650
                  ? "default"
                  : projectedScore >= 550
                    ? "warning"
                    : "danger"
            }
          >
            {tier.name}
          </Badge>
          <div className="mt-3 text-xs text-zinc-400 dark:text-zinc-500 text-center">
            Score range: 300 &ndash; 850
          </div>
        </div>
      </div>
    </Card>
  );
}

export { ScoreSimulator };
