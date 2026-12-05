import { Card, CardBody } from "@/components/ui/card";

interface StatItem {
  label: string;
  value: string;
  change?: { value: string; positive: boolean };
  icon: "credit-lines" | "borrowed" | "health" | "expiry";
}

interface QuickStatsProps {
  stats: StatItem[];
  className?: string;
}

const iconPaths: Record<StatItem["icon"], string> = {
  "credit-lines":
    "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
  borrowed:
    "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  health:
    "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
  expiry:
    "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
};

function QuickStats({ stats, className = "" }: QuickStatsProps) {
  return (
    <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}>
      {stats.map((stat) => (
        <Card key={stat.label} variant="default">
          <CardBody>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                  {stat.label}
                </p>
                <p className="mt-2 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                  {stat.value}
                </p>
                {stat.change && (
                  <p
                    className={`mt-1 text-xs font-medium ${
                      stat.change.positive
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {stat.change.positive ? "+" : ""}
                    {stat.change.value}
                  </p>
                )}
              </div>
              <div className="p-2 rounded-lg bg-brand-50 dark:bg-brand-900/20">
                <svg
                  className="w-5 h-5 text-brand-600 dark:text-brand-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={iconPaths[stat.icon]}
                  />
                </svg>
              </div>
            </div>
          </CardBody>
        </Card>
      ))}
    </div>
  );
}

export { QuickStats, type QuickStatsProps, type StatItem };
