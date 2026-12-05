"use client";

import { useParams } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ProofStatusBadge } from "@/components/credit/proof-status-badge";
import { useApi } from "@/hooks/use-api";
import * as proofsApi from "@/lib/api/proofs";
import { truncateAddress } from "@/lib/format";

interface ProofDetail {
  id: string;
  circuitId: string;
  status: "queued" | "generating" | "complete" | "failed";
  inputHash: string;
  proofData: string | null;
  publicInputs: string[];
  nullifier: string | null;
  createdAt: string;
  completedAt: string | null;
  onChainTx: string | null;
  error: string | null;
}

export default function ProofDetailPage() {
  const params = useParams<{ id: string }>();
  const proof = useApi<ProofDetail>(() => proofsApi.getProof(params.id), [params.id]);

  const statusMap: Record<string, "generating" | "verified" | "failed" | "none"> = {
    queued: "none",
    generating: "generating",
    complete: "verified",
    failed: "failed",
  };

  if (proof.loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  if (!proof.data) {
    return (
      <div className="text-center py-16 text-zinc-500 dark:text-zinc-400">
        Proof not found
      </div>
    );
  }

  const p = proof.data;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "ZK Proofs", href: "/proofs" },
          { label: `Proof ${params.id.slice(0, 8)}...` },
        ]}
      />

      <PageHeader
        title={`Proof #${p.id.slice(0, 8)}`}
        description={`Circuit: ${p.circuitId}`}
      >
        <ProofStatusBadge status={statusMap[p.status] ?? "none"} />
      </PageHeader>

      <div className="space-y-6">
        <Card className="p-6">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
            Proof Details
          </h3>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <dt className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                Proof ID
              </dt>
              <dd className="text-sm font-mono text-zinc-900 dark:text-zinc-100">
                {p.id}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                Circuit
              </dt>
              <dd className="text-sm text-zinc-900 dark:text-zinc-100">
                {p.circuitId}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                Status
              </dt>
              <dd>
                <Badge
                  variant={
                    p.status === "complete"
                      ? "success"
                      : p.status === "failed"
                        ? "danger"
                        : "warning"
                  }
                >
                  {p.status}
                </Badge>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                Created
              </dt>
              <dd className="text-sm text-zinc-900 dark:text-zinc-100">
                {new Date(p.createdAt).toLocaleString()}
              </dd>
            </div>
            {p.completedAt && (
              <div>
                <dt className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                  Completed
                </dt>
                <dd className="text-sm text-zinc-900 dark:text-zinc-100">
                  {new Date(p.completedAt).toLocaleString()}
                </dd>
              </div>
            )}
            <div>
              <dt className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                Input Hash
              </dt>
              <dd className="text-sm font-mono text-zinc-700 dark:text-zinc-300 break-all">
                {p.inputHash}
              </dd>
            </div>
            {p.proofData && (
              <div>
                <dt className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                  Proof Data
                </dt>
                <dd className="text-sm font-mono text-zinc-700 dark:text-zinc-300">
                  {truncateAddress(p.proofData)}
                </dd>
              </div>
            )}
            {p.nullifier && (
              <div>
                <dt className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                  Nullifier
                </dt>
                <dd className="text-sm font-mono text-zinc-700 dark:text-zinc-300">
                  {truncateAddress(p.nullifier)}
                </dd>
              </div>
            )}
            {p.onChainTx && (
              <div>
                <dt className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                  On-Chain TX
                </dt>
                <dd className="text-sm font-mono text-indigo-500">
                  {truncateAddress(p.onChainTx)}
                </dd>
              </div>
            )}
          </dl>

          {p.error && (
            <div className="mt-4 rounded-lg bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 p-3">
              <p className="text-sm text-red-700 dark:text-red-400">
                {p.error}
              </p>
            </div>
          )}
        </Card>

        {p.publicInputs.length > 0 && (
          <Card className="p-6">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
              Public Inputs
            </h3>
            <div className="space-y-2">
              {p.publicInputs.map((input, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-sm font-mono bg-zinc-50 dark:bg-zinc-800/50 rounded px-3 py-2"
                >
                  <span className="text-zinc-400 dark:text-zinc-500">
                    [{i}]
                  </span>
                  <span className="text-zinc-700 dark:text-zinc-300 break-all">
                    {input}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        )}

        <div className="flex gap-3">
          {p.status === "complete" && !p.onChainTx && (
            <Button variant="primary">Submit On-Chain</Button>
          )}
          {p.status === "failed" && (
            <Button variant="outline" onClick={() => proofsApi.retryProof(p.id)}>
              Retry Generation
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
