"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { truncateAddress } from "@/lib/format";
import type { Dispute } from "@/types";

interface DisputeCardProps {
  dispute: Dispute;
  className?: string;
}

const statusVariant: Record<string, "success" | "warning" | "danger" | "default"> = {
  pending: "warning",
  under_review: "default",
  resolved_valid: "success",
  resolved_invalid: "danger",
  escalated: "danger",
};

const reasonLabels: Record<string, string> = {
  incorrect_tier: "Incorrect Tier",
  stale_data: "Stale Data",
  fraudulent_proof: "Fraudulent Proof",
  data_error: "Data Error",
  other: "Other",
};

function DisputeCard({ dispute, className = "" }: DisputeCardProps) {
  return (
    <Card className={`p-5 ${className}`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Dispute #{dispute.id.slice(0, 8)}
            </h4>
            <Badge variant={statusVariant[dispute.status] ?? "default"}>
              {dispute.status.replace("_", " ")}
            </Badge>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Filed {new Date(dispute.filedAt).toLocaleDateString()} &middot;{" "}
            {reasonLabels[dispute.reason] ?? dispute.reason}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-3">
        <div>
          <div className="text-xs text-zinc-500 dark:text-zinc-400 mb-0.5">
            Challenger
          </div>
          <div className="text-sm font-mono text-zinc-700 dark:text-zinc-300">
            {truncateAddress(dispute.challengerAddress)}
          </div>
        </div>
        <div>
          <div className="text-xs text-zinc-500 dark:text-zinc-400 mb-0.5">
            Subject
          </div>
          <div className="text-sm font-mono text-zinc-700 dark:text-zinc-300">
            {truncateAddress(dispute.subjectAddress)}
          </div>
        </div>
      </div>

      <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
        {dispute.description}
      </p>

      {dispute.evidenceHash && (
        <div className="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            Evidence:{" "}
          </span>
          <span className="text-xs font-mono text-zinc-600 dark:text-zinc-400">
            {truncateAddress(dispute.evidenceHash)}
          </span>
        </div>
      )}

      {dispute.resolvedAt && (
        <div className="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400">
          Resolved {new Date(dispute.resolvedAt).toLocaleDateString()}
          {dispute.resolution && (
            <span> &mdash; {dispute.resolution}</span>
          )}
        </div>
      )}
    </Card>
  );
}

export { DisputeCard };
