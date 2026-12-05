import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TierExplainerProps {
  currentTier: string;
  className?: string;
}

const tiers = [
  {
    name: "Prime",
    key: "prime",
    color: "#10b981",
    scoreRange: "750-850",
    ltvBoost: "+20%",
    description:
      "Top-tier credit standing. Access the highest LTV ratios and lowest interest rates across all lending pools.",
    benefits: [
      "Up to 80% LTV on undercollateralized loans",
      "Priority pool access",
      "Lowest interest rates",
    ],
  },
  {
    name: "Near Prime",
    key: "near_prime",
    color: "#3b82f6",
    scoreRange: "650-749",
    ltvBoost: "+12%",
    description:
      "Strong credit profile. Good access to undercollateralized lending with favorable terms.",
    benefits: [
      "Up to 72% LTV",
      "Competitive interest rates",
      "Most pool access",
    ],
  },
  {
    name: "Subprime",
    key: "subprime",
    color: "#f59e0b",
    scoreRange: "550-649",
    ltvBoost: "+5%",
    description:
      "Moderate credit standing. Limited undercollateralized access with standard terms.",
    benefits: [
      "Up to 65% LTV",
      "Standard interest rates",
      "Select pool access",
    ],
  },
  {
    name: "Deep Subprime",
    key: "deep_subprime",
    color: "#ef4444",
    scoreRange: "300-549",
    ltvBoost: "+0%",
    description:
      "Lower credit tier. Fully collateralized lending only with higher rates.",
    benefits: [
      "Standard collateralized lending",
      "Opportunity to build score",
      "Score improvement tracking",
    ],
  },
  {
    name: "Unscored",
    key: "unscored",
    color: "#6b7280",
    scoreRange: "N/A",
    ltvBoost: "+0%",
    description:
      "No credit proof generated yet. Connect data sources and generate a ZK proof to get scored.",
    benefits: [
      "Basic collateralized lending",
      "Free first proof generation",
      "No data exposure",
    ],
  },
];

function TierExplainer({ currentTier, className = "" }: TierExplainerProps) {
  return (
    <Card className={`p-6 ${className}`}>
      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-1">
        Credit Tiers
      </h3>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-5">
        Your credit tier determines your LTV ratio boost and pool access.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {tiers.map((tier) => {
          const isCurrent = tier.key === currentTier;

          return (
            <div
              key={tier.key}
              className={`rounded-lg border p-4 transition-colors ${
                isCurrent
                  ? "border-indigo-500 bg-indigo-50/50 dark:bg-indigo-900/10 ring-1 ring-indigo-500/20"
                  : "border-zinc-200 dark:border-zinc-800"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: tier.color }}
                />
                <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {tier.name}
                </span>
                {isCurrent && (
                  <Badge variant="default" className="ml-auto text-[10px]">
                    You
                  </Badge>
                )}
              </div>

              <div className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                Score: {tier.scoreRange}
              </div>
              <div className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mb-3">
                LTV Boost: {tier.ltvBoost}
              </div>

              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3 line-clamp-3">
                {tier.description}
              </p>

              <ul className="space-y-1">
                {tier.benefits.map((benefit, i) => (
                  <li
                    key={i}
                    className="text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-1.5"
                  >
                    <svg
                      className="h-3.5 w-3.5 shrink-0 mt-0.5"
                      style={{ color: tier.color }}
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
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export { TierExplainer };
