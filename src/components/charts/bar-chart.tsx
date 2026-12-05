"use client";

interface BarDataPoint {
  label: string;
  value: number;
  color?: string;
}

interface BarChartProps {
  data: BarDataPoint[];
  defaultColor?: string;
  height?: number;
  barRadius?: number;
  className?: string;
}

function BarChart({
  data,
  defaultColor = "#3b63f4",
  height = 160,
  barRadius = 4,
  className = "",
}: BarChartProps) {
  if (data.length === 0) return null;

  const width = 500;
  const padding = { top: 10, right: 10, bottom: 25, left: 10 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const maxVal = Math.max(...data.map((d) => d.value));
  const barWidth = Math.min(40, (chartW / data.length) * 0.6);
  const gap = (chartW - barWidth * data.length) / (data.length + 1);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`w-full h-auto ${className}`}
    >
      {data.map((d, i) => {
        const barHeight = maxVal > 0 ? (d.value / maxVal) * chartH : 0;
        const x = padding.left + gap + i * (barWidth + gap);
        const y = padding.top + chartH - barHeight;
        const color = d.color ?? defaultColor;

        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              rx={barRadius}
              fill={color}
              opacity={0.85}
            />
            <text
              x={x + barWidth / 2}
              y={height - 3}
              textAnchor="middle"
              className="fill-zinc-400 dark:fill-zinc-500 text-[10px]"
            >
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export { BarChart, type BarChartProps, type BarDataPoint };
