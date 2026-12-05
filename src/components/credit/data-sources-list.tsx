"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface DataSource {
  id: string;
  name: string;
  type: string;
  weight: number;
  active: boolean;
  lastSync: string | null;
}

interface DataSourcesListProps {
  sources: DataSource[];
  className?: string;
}

const sourceTypeIcons: Record<string, string> = {
  bank: "🏦",
  exchange: "📊",
  protocol: "🔗",
  manual: "📝",
};

function DataSourcesList({ sources, className = "" }: DataSourcesListProps) {
  return (
    <Card className={`p-6 ${className}`}>
      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
        Data Sources
      </h3>

      {sources.length === 0 ? (
        <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center py-8">
          No data sources connected yet. Connect a source to generate your
          credit score.
        </p>
      ) : (
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {sources.map((source) => (
            <div
              key={source.id}
              className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">
                  {sourceTypeIcons[source.type] ?? "📄"}
                </span>
                <div>
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {source.name}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {source.type} &middot; {source.weight}% weight
                    {source.lastSync && (
                      <>
                        {" "}
                        &middot; Synced{" "}
                        {new Date(source.lastSync).toLocaleDateString()}
                      </>
                    )}
                  </div>
                </div>
              </div>

              <Badge
                variant={source.active ? "success" : "default"}
              >
                {source.active ? "Active" : "Inactive"}
              </Badge>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

export { DataSourcesList, type DataSourcesListProps };
