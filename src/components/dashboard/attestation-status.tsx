import type { CreditAttestation } from "@/types";
import { Card, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate, daysUntil } from "@/lib/format";

interface AttestationStatusProps {
  attestation: CreditAttestation | null;
  onRequestProof?: () => void;
  className?: string;
}

function AttestationStatus({
  attestation,
  onRequestProof,
  className = "",
}: AttestationStatusProps) {
  if (!attestation) {
    return (
      <Card className={className}>
        <CardBody className="text-center py-8">
          <div className="mx-auto w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            No Active Attestation
          </h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Generate a ZK proof to receive your on-chain credit attestation.
          </p>
          {onRequestProof && (
            <Button size="sm" className="mt-4" onClick={onRequestProof}>
              Generate Proof
            </Button>
          )}
        </CardBody>
      </Card>
    );
  }

  const daysLeft = daysUntil(attestation.expiresAt);
  const isExpired = daysLeft === 0;

  return (
    <Card className={className}>
      <CardBody>
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Attestation Status
          </h3>
          <Badge variant={isExpired ? "warning" : "success"} dot>
            {isExpired ? "Expired" : "Active"}
          </Badge>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">Issued</span>
            <span className="text-zinc-900 dark:text-zinc-100 font-medium">
              {formatDate(attestation.issuedAt)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">Expires</span>
            <span className="text-zinc-900 dark:text-zinc-100 font-medium">
              {formatDate(attestation.expiresAt)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">Time Left</span>
            <span
              className={`font-medium ${
                daysLeft < 7
                  ? "text-red-600 dark:text-red-400"
                  : daysLeft < 30
                    ? "text-amber-600 dark:text-amber-400"
                    : "text-emerald-600 dark:text-emerald-400"
              }`}
            >
              {isExpired ? "Expired" : `${daysLeft} days`}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">Nonce</span>
            <span className="text-zinc-900 dark:text-zinc-100 font-mono text-xs">
              #{attestation.nonce}
            </span>
          </div>
        </div>

        {(isExpired || daysLeft < 7) && onRequestProof && (
          <Button size="sm" fullWidth className="mt-4" onClick={onRequestProof}>
            {isExpired ? "Renew Attestation" : "Renew Early"}
          </Button>
        )}
      </CardBody>
    </Card>
  );
}

export { AttestationStatus, type AttestationStatusProps };
