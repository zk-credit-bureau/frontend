import { Badge } from "@/components/ui/badge";

type ProofStatus = "generating" | "verified" | "expired" | "failed" | "none";

interface ProofStatusBadgeProps {
  status: ProofStatus;
  className?: string;
}

const statusConfig: Record<
  ProofStatus,
  { label: string; variant: "success" | "warning" | "danger" | "default" }
> = {
  generating: { label: "Generating...", variant: "warning" },
  verified: { label: "Verified", variant: "success" },
  expired: { label: "Expired", variant: "danger" },
  failed: { label: "Failed", variant: "danger" },
  none: { label: "No Proof", variant: "default" },
};

function ProofStatusBadge({ status, className = "" }: ProofStatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge variant={config.variant} className={className}>
      {status === "generating" && (
        <svg
          className="animate-spin -ml-0.5 mr-1.5 h-3 w-3"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {status === "verified" && (
        <svg
          className="-ml-0.5 mr-1 h-3 w-3"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 12.75l6 6 9-13.5"
          />
        </svg>
      )}
      {status === "expired" && (
        <svg
          className="-ml-0.5 mr-1 h-3 w-3"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      )}
      {config.label}
    </Badge>
  );
}

export { ProofStatusBadge, type ProofStatus };
