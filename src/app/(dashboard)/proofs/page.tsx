"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ProofStatusBadge } from "@/components/credit/proof-status-badge";
import { useApi } from "@/hooks/use-api";
import * as proofsApi from "@/lib/api/proofs";
import { truncateAddress } from "@/lib/format";

interface ProofRequest {
  id: string;
  circuitId: string;
  status: "queued" | "generating" | "complete" | "failed";
  inputHash: string;
  proofData: string | null;
  createdAt: string;
  completedAt: string | null;
}

export default function ProofsPage() {
  const [page, setPage] = useState(1);
  const proofs = useApi<{ data: ProofRequest[]; total: number }>(
    () => proofsApi.listProofs(page, 10),
    [page],
  );
  const [requesting, setRequesting] = useState(false);

  async function handleNewProof() {
    setRequesting(true);
    try {
      await proofsApi.requestProof({ circuitId: "credit-score-v1" });
      proofs.refetch?.();
    } finally {
      setRequesting(false);
    }
  }

  const statusMap: Record<string, "generating" | "verified" | "failed" | "none"> = {
    queued: "none",
    generating: "generating",
    complete: "verified",
    failed: "failed",
  };

  return (
    <>
      <PageHeader
        title="ZK Proofs"
        description="Generate and manage your zero-knowledge credit proofs"
      >
        <Button
          variant="primary"
          size="sm"
          onClick={handleNewProof}
          disabled={requesting}
        >
          {requesting ? "Requesting..." : "New Proof"}
        </Button>
      </PageHeader>

      {proofs.loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-xl" />
          ))}
        </div>
      ) : (proofs.data?.data ?? []).length === 0 ? (
        <Card className="text-center py-16">
          <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
            <svg
              className="h-6 w-6 text-indigo-500"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
              />
            </svg>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
            No ZK proofs generated yet. Generate your first proof to get a
            credit attestation on-chain.
          </p>
          <Button variant="primary" onClick={handleNewProof} disabled={requesting}>
            Generate First Proof
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {(proofs.data?.data ?? []).map((proof) => (
            <Card key={proof.id} className="p-5">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      Proof #{proof.id.slice(0, 8)}
                    </span>
                    <ProofStatusBadge
                      status={statusMap[proof.status] ?? "none"}
                    />
                  </div>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    Circuit: {proof.circuitId}
                  </span>
                </div>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {new Date(proof.createdAt).toLocaleString()}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-3">
                <div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    Input Hash
                  </div>
                  <div className="text-xs font-mono text-zinc-700 dark:text-zinc-300">
                    {truncateAddress(proof.inputHash)}
                  </div>
                </div>
                {proof.proofData && (
                  <div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                      Proof Data
                    </div>
                    <div className="text-xs font-mono text-zinc-700 dark:text-zinc-300">
                      {truncateAddress(proof.proofData)}
                    </div>
                  </div>
                )}
              </div>

              {proof.status === "complete" && (
                <div className="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                  <Button variant="outline" size="sm">
                    Submit On-Chain
                  </Button>
                </div>
              )}

              {proof.status === "failed" && (
                <div className="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => proofsApi.retryProof(proof.id)}
                  >
                    Retry
                  </Button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
