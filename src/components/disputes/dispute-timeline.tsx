interface TimelineStep {
  label: string;
  timestamp: string | null;
  status: "complete" | "current" | "upcoming";
  description?: string;
}

interface DisputeTimelineProps {
  steps: TimelineStep[];
  className?: string;
}

function DisputeTimeline({ steps, className = "" }: DisputeTimelineProps) {
  return (
    <div className={className}>
      <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
        Resolution Timeline
      </h4>

      <ol className="relative border-l-2 border-zinc-200 dark:border-zinc-700 ml-3 space-y-6">
        {steps.map((step, i) => {
          const dotColor =
            step.status === "complete"
              ? "bg-emerald-500"
              : step.status === "current"
                ? "bg-indigo-500 ring-4 ring-indigo-500/20"
                : "bg-zinc-300 dark:bg-zinc-600";

          return (
            <li key={i} className="ml-6">
              <span
                className={`absolute -left-[9px] w-4 h-4 rounded-full ${dotColor}`}
              />
              <div className="flex items-center justify-between">
                <h5
                  className={`text-sm font-medium ${
                    step.status === "upcoming"
                      ? "text-zinc-400 dark:text-zinc-500"
                      : "text-zinc-900 dark:text-zinc-100"
                  }`}
                >
                  {step.label}
                </h5>
                {step.timestamp && (
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {new Date(step.timestamp).toLocaleDateString()}
                  </span>
                )}
              </div>
              {step.description && (
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  {step.description}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export { DisputeTimeline, type TimelineStep };
