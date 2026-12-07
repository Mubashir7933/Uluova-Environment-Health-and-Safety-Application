import { Card } from "@/components/ui/Card";
import type { MonthlyPoint } from "@/lib/types";

// Dependency-free SVG line chart. Swap for Recharts later if we need tooltips/zoom.
const W = 560;
const H = 220;
const PAD = { top: 12, right: 16, bottom: 28, left: 32 };

const series = [
  { key: "reported", label: "Bildirilen", color: "#3b82f6" },
  { key: "closed", label: "Kapatılan", color: "#22c55e" },
] as const;

export function MonthlyTrendChart({ data }: { data: MonthlyPoint[] }) {
  const values = data.flatMap((d) => [d.reported, d.closed]);
  const step = 9;
  const yMin = Math.floor(Math.min(...values) / step) * step;
  const yMax = Math.ceil(Math.max(...values) / step) * step;
  const ticks = Array.from({ length: (yMax - yMin) / step + 1 }, (_, i) => yMin + i * step);

  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (data.length === 1 ? innerW / 2 : (i * innerW) / (data.length - 1));
  const y = (v: number) => PAD.top + innerH - ((v - yMin) / (yMax - yMin || 1)) * innerH;

  return (
    <Card
      title="Aylık EHS Performansı"
      subtitle="Bildirilen ve doğrulanarak kapatılan kayıtlar"
      action={
        <div className="flex gap-4 text-xs text-muted">
          {series.map((s) => (
            <span key={s.key} className="flex items-center gap-1.5">
              <span className="size-2 rounded-full" style={{ background: s.color }} />
              {s.label}
            </span>
          ))}
        </div>
      }
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Aylık bildirilen ve kapatılan kayıt sayıları">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke="currentColor" className="text-line" strokeDasharray="3 4" />
            <text x={PAD.left - 8} y={y(t)} textAnchor="end" dominantBaseline="central" className="fill-faint text-[10px]">
              {t}
            </text>
          </g>
        ))}
        {data.map((d, i) => (
          <text key={d.month} x={x(i)} y={H - 8} textAnchor="middle" className="fill-faint text-[10px]">
            {d.month}
          </text>
        ))}
        {series.map((s) => (
          <g key={s.key}>
            <polyline
              fill="none"
              stroke={s.color}
              strokeWidth={2}
              strokeLinejoin="round"
              points={data.map((d, i) => `${x(i)},${y(d[s.key])}`).join(" ")}
            />
            {data.map((d, i) => (
              <circle key={i} cx={x(i)} cy={y(d[s.key])} r={3.5} fill={s.color}>
                <title>{`${d.month} — ${s.label}: ${d[s.key]}`}</title>
              </circle>
            ))}
          </g>
        ))}
      </svg>
    </Card>
  );
}
