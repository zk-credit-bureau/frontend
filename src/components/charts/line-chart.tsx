"use client";

interface DataPoint {
  label: string;
  value: number;
}

interface LineChartProps {
  data: DataPoint[];
  color?: string;
  height?: number;
  showDots?: boolean;
  showArea?: boolean;
  className?: string;
}

function LineChart({
  data,
  color = "#3b63f4",
  height = 160,
  showDots = true,
  showArea = false,
  className = "",
}: LineChartProps) {
  if (data.length === 0) return null;

  const width = 500;
  const padding = { top: 10, right: 10, bottom: 25, left: 10 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const maxVal = Math.max(...data.map((d) => d.value));
  const minVal = Math.min(...data.map((d) => d.value));
  const range = maxVal - minVal || 1;

  const points = data.map((d, i) => ({
    x: padding.left + (i / Math.max(1, data.length - 1)) * chartW,
    y: padding.top + chartH - ((d.value - minVal) / range) * chartH,
    label: d.label,
    value: d.value,
  }));

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${
    padding.top + chartH
  } L ${points[0].x} ${padding.top + chartH} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`w-full h-auto ${className}`}
    >
      {showArea && (
        <path d={areaPath} fill={color} opacity={0.1} />
      )}

      <path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {showDots &&
        points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={3}
            fill={color}
            className="stroke-white dark:stroke-zinc-900"
            strokeWidth={2}
          />
        ))}

      {points
        .filter(
          (_, i) =>
            i === 0 ||
            i === points.length - 1 ||
            i % Math.max(1, Math.floor(points.length / 5)) === 0,
        )
        .map((p, i) => (
          <text
            key={i}
            x={p.x}
            y={height - 3}
            textAnchor="middle"
            className="fill-zinc-400 dark:fill-zinc-500 text-[10px]"
          >
            {p.label}
          </text>
        ))}
    </svg>
  );
}

export { LineChart, type LineChartProps, type DataPoint };
