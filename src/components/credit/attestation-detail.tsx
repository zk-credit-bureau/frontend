"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { truncateAddress, daysUntil } from "@/lib/format";
import type { CreditAttestation } from "@/types";

interface AttestationDetailProps {
  attestation: CreditAttestation | null;
  className?: string;
}

function AttestationDetail({
  attestation,
  className = "",
}: AttestationDetailProps) {
  if (!attestation) {
    return (
      <Card className={`p-6 ${className}`}>
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
          On-Chain Attestation
        </h3>
        <div className="text-center py-8">
          <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
            <svg
              className="h-6 w-6 text-zinc-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
              />
            </svg>
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-3">
            No on-chain attestation found
          </p>
          <Button variant="primary" size="sm">
            Generate Proof
          </Button>
        </div>
      </Card>
    );
  }

  const remaining = daysUntil(attestation.expiresAt);
  const isExpired = remaining <= 0;
  const isExpiringSoon = remaining > 0 && remaining <= 7;

  return (
    <Card className={`p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          On-Chain Attestation
        </h3>
        <Badge
          variant={isExpired ? "danger" : isExpiringSoon ? "warning" : "success"}
        >
          {isExpired
            ? "Expired"
            : isExpiringSoon
              ? `Expires in ${remaining}d`
              : "Active"}
        </Badge>
      </div>

      <dl className="space-y-3">
        <div className="flex justify-between text-sm">
          <dt className="text-zinc-500 dark:text-zinc-400">Tier</dt>
          <dd className="font-medium text-zinc-900 dark:text-zinc-100 capitalize">
            {attestation.tier.replace("_", " ")}
          </dd>
        </div>
        <div className="flex justify-between text-sm">
          <dt className="text-zinc-500 dark:text-zinc-400">Score Commitment</dt>
          <dd className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
            {truncateAddress(attestation.scoreCommitment)}
          </dd>
        </div>
        <div className="flex justify-between text-sm">
          <dt className="text-zinc-500 dark:text-zinc-400">Proof Hash</dt>
          <dd className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
            {truncateAddress(attestation.proofHash)}
          </dd>
        </div>
        <div className="flex justify-between text-sm">
          <dt className="text-zinc-500 dark:text-zinc-400">On-Chain TX</dt>
          <dd className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
            {attestation.onChainTx
              ? truncateAddress(attestation.onChainTx)
              : "Pending"}
          </dd>
        </div>
        <div className="flex justify-between text-sm">
          <dt className="text-zinc-500 dark:text-zinc-400">Issued</dt>
          <dd className="text-zinc-700 dark:text-zinc-300">
            {new Date(attestation.issuedAt).toLocaleDateString()}
          </dd>
        </div>
        <div className="flex justify-between text-sm">
          <dt className="text-zinc-500 dark:text-zinc-400">Expires</dt>
          <dd className="text-zinc-700 dark:text-zinc-300">
            {new Date(attestation.expiresAt).toLocaleDateString()}
          </dd>
        </div>
      </dl>

      {(isExpired || isExpiringSoon) && (
        <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
          <Button variant="primary" size="sm" className="w-full">
            {isExpired ? "Renew Attestation" : "Renew Early"}
          </Button>
        </div>
      )}
    </Card>
  );
}

export { AttestationDetail };
