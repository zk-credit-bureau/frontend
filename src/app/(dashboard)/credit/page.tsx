"use client";

import { PageHeader } from "@/components/layout/page-header";
import { CreditScoreCard } from "@/components/dashboard/credit-score-card";
import { ScoreBreakdown } from "@/components/credit/score-breakdown";
import { DataSourcesList } from "@/components/credit/data-sources-list";
import { AttestationDetail } from "@/components/credit/attestation-detail";
import { ReportHistoryTable } from "@/components/credit/report-history-table";
import { RequestReportButton } from "@/components/credit/request-report-button";
import { TierExplainer } from "@/components/credit/tier-explainer";
import { DashboardSkeleton } from "@/components/dashboard/dashboard-skeleton";
import {
  useCreditScore,
  useScoreFactors,
  useDataSources,
  useAttestation,
  useCreditReports,
  useScoreHistory,
} from "@/hooks/use-credit-data";
import { useState } from "react";
import { daysUntil } from "@/lib/format";

export default function CreditOverviewPage() {
  const [reportPage, setReportPage] = useState(1);
  const score = useCreditScore();
  const factors = useScoreFactors();
  const sources = useDataSources();
  const attestation = useAttestation();
  const reports = useCreditReports(reportPage);
  const history = useScoreHistory(12);

  if (score.loading && factors.loading) {
    return <DashboardSkeleton />;
  }

  const tier = score.data?.tier ?? "unscored";
  const proofStatus = attestation.data
    ? daysUntil(attestation.data.expiresAt) > 0
      ? "verified"
      : "expired"
    : "none";

  return (
    <>
      <PageHeader
        title="Credit Score"
        description="Your zero-knowledge credit assessment and on-chain attestation"
      >
        <RequestReportButton />
      </PageHeader>

      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <CreditScoreCard
            tier={tier}
            lastUpdated={score.data?.lastUpdated ?? null}
            proofStatus={proofStatus as "verified" | "expired" | "none"}
          />
          <div className="lg:col-span-2">
            <ScoreBreakdown factors={factors.data ?? []} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AttestationDetail attestation={attestation.data ?? null} />
          <DataSourcesList sources={sources.data ?? []} />
        </div>

        <TierExplainer currentTier={tier} />

        <ReportHistoryTable
          reports={reports.data?.data ?? []}
          totalPages={reports.data?.totalPages ?? 1}
          currentPage={reportPage}
          onPageChange={setReportPage}
        />
      </div>
    </>
  );
}
