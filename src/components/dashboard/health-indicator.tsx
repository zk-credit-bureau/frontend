interface HealthIndicatorProps {
  healthFactor: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

function HealthIndicator({
  healthFactor,
  size = "md",
  showLabel = true,
  className = "",
}: HealthIndicatorProps) {
  const getColor = () => {
    if (healthFactor > 2) return { bg: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400", label: "Healthy" };
    if (healthFactor > 1.5) return { bg: "bg-blue-500", text: "text-blue-600 dark:text-blue-400", label: "Good" };
    if (healthFactor > 1.2) return { bg: "bg-amber-500", text: "text-amber-600 dark:text-amber-400", label: "Caution" };
    if (healthFactor > 1.0) return { bg: "bg-orange-500", text: "text-orange-600 dark:text-orange-400", label: "Warning" };
    return { bg: "bg-red-500", text: "text-red-600 dark:text-red-400", label: "Danger" };
  };

  const color = getColor();
  const percentage = Math.min(100, (healthFactor / 3) * 100);

  const sizeStyles = {
    sm: { bar: "h-1.5", text: "text-xs" },
    md: { bar: "h-2", text: "text-sm" },
    lg: { bar: "h-3", text: "text-base" },
  };

  const styles = sizeStyles[size];

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-1">
        <span className={`${styles.text} font-medium ${color.text}`}>
          {healthFactor > 100 ? ">100" : healthFactor.toFixed(2)}
        </span>
        {showLabel && (
          <span className={`${styles.text} ${color.text}`}>{color.label}</span>
        )}
      </div>
      <div className={`w-full ${styles.bar} rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden`}>
        <div
          className={`${styles.bar} rounded-full ${color.bg} transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export { HealthIndicator, type HealthIndicatorProps };
