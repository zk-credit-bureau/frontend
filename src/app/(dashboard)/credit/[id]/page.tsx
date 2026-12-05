"use client";

import { useParams } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ScoreBreakdown } from "@/components/credit/score-breakdown";
import { DataSourcesList } from "@/components/credit/data-sources-list";
import { AttestationDetail } from "@/components/credit/attestation-detail";
import { ProofStatusBadge } from "@/components/credit/proof-status-badge";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useCreditReport, useAttestation } from "@/hooks/use-credit-data";
import { daysUntil } from "@/lib/format";

export default function CreditReportDetailPage() {
  const params = useParams<{ id: string }>();
  const report = useCreditReport(params.id);
  const attestation = useAttestation();

  if (report.loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Skeleton className="h-64 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      </div>
    );
  }

  if (report.error || !report.data) {
    return (
      <div className="text-center py-16">
        <p className="text-red-500 mb-2">Failed to load report</p>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {report.error?.message ?? "Report not found"}
        </p>
      </div>
    );
  }

  const r = report.data;
  const proofStatus = attestation.data
    ? daysUntil(attestation.data.expiresAt) > 0
      ? "verified"
      : "expired"
    : "none";

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Credit Score", href: "/credit" },
          { label: `Report ${params.id.slice(0, 8)}...` },
        ]}
      />

      <PageHeader
        title="Credit Report Detail"
        description={`Generated on ${new Date(r.createdAt).toLocaleDateString()}`}
      >
        <div className="flex items-center gap-3">
          <Badge
            variant={
              r.tier === "prime" || r.tier === "near_prime"
                ? "success"
                : r.tier === "subprime"
                  ? "warning"
                  : "danger"
            }
          >
            {r.tier.replace("_", " ")}
          </Badge>
          <ProofStatusBadge status={proofStatus as "verified" | "expired" | "none"} />
        </div>
      </PageHeader>

      <div className="space-y-6">
        <Card className="p-6">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
            Report Summary
          </h3>
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <dt className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                Report ID
              </dt>
              <dd className="text-sm font-mono text-zinc-900 dark:text-zinc-100">
                {r.id.slice(0, 12)}...
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                Credit Tier
              </dt>
              <dd className="text-sm font-medium text-zinc-900 dark:text-zinc-100 capitalize">
                {r.tier.replace("_", " ")}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                Data Sources
              </dt>
              <dd className="text-sm text-zinc-900 dark:text-zinc-100">
                {r.dataSourceCount} sources
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                Status
              </dt>
              <dd>
                <Badge
                  variant={r.status === "complete" ? "success" : "warning"}
                >
                  {r.status}
                </Badge>
              </dd>
            </div>
          </dl>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ScoreBreakdown factors={r.factors ?? []} />
          <AttestationDetail attestation={attestation.data ?? null} />
        </div>

        <DataSourcesList sources={r.dataSources ?? []} />
      </div>
    </>
  );
}
