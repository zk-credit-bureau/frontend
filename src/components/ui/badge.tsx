import type { HTMLAttributes } from "react";

type CreditTier = "prime" | "near-prime" | "subprime" | "deep-subprime" | "unscored";
type BadgeVariant = "default" | "success" | "warning" | "error" | "info" | CreditTier;
type BadgeSize = "sm" | "md" | "lg";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  success: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  warning: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  error: "bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  info: "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  prime: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  "near-prime": "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  subprime: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  "deep-subprime": "bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  unscored: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
};

const dotColors: Record<BadgeVariant, string> = {
  default: "bg-zinc-400",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  error: "bg-red-500",
  info: "bg-blue-500",
  prime: "bg-emerald-500",
  "near-prime": "bg-blue-500",
  subprime: "bg-amber-500",
  "deep-subprime": "bg-red-500",
  unscored: "bg-zinc-400",
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-0.5 text-xs",
  lg: "px-3 py-1 text-sm",
};

const tierLabels: Record<CreditTier, string> = {
  prime: "Prime",
  "near-prime": "Near Prime",
  subprime: "Subprime",
  "deep-subprime": "Deep Subprime",
  unscored: "Unscored",
};

function Badge({
  variant = "default",
  size = "md",
  dot = false,
  className = "",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1.5 font-medium rounded-full
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
      {...props}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`}
        />
      )}
      {children}
    </span>
  );
}

function TierBadge({
  tier,
  size = "md",
  className = "",
}: {
  tier: CreditTier;
  size?: BadgeSize;
  className?: string;
}) {
  return (
    <Badge variant={tier} size={size} dot className={className}>
      {tierLabels[tier]}
    </Badge>
  );
}

export { Badge, TierBadge, type BadgeProps, type CreditTier, type BadgeVariant };
