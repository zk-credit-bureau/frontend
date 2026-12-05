"use client";

import { PageHeader } from "@/components/layout/page-header";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ScoreSimulator } from "@/components/credit/score-simulator";
import { TierExplainer } from "@/components/credit/tier-explainer";
import { useCreditScore } from "@/hooks/use-credit-data";

export default function ScoreSimulatorPage() {
  const score = useCreditScore();
  const currentTier = score.data?.tier ?? "unscored";

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Credit Score", href: "/credit" },
          { label: "Score Simulator" },
        ]}
      />

      <PageHeader
        title="Score Simulator"
        description="Explore how different factors affect your credit tier and borrowing power"
      />

      <div className="space-y-6">
        <ScoreSimulator />
        <TierExplainer currentTier={currentTier} />
      </div>
    </>
  );
}
