import type { CountEntry } from "@/lib/types";

interface BarChartProps {
  title: string;
  data: CountEntry[];
  colorForIndex?: (index: number, total: number) => string;
}

const DEFAULT_COLOR = "#2a78d6";

export function BarChart({ title, data, colorForIndex }: BarChartProps) {
  const max = Math.max(1, ...data.map((d) => d.count));

  return (
    <div className="rounded-lg border border-line-hairline bg-surface p-4 dark:border-line-hairline-dark dark:bg-surface-dark">
      <h3 className="mb-4 text-sm font-semibold text-ink-primary dark:text-ink-primary-dark">{title}</h3>
      <div className="flex flex-col gap-3">
        {data.map((entry, i) => {
          const pct = (entry.count / max) * 100;
          const color = colorForIndex ? colorForIndex(i, data.length) : DEFAULT_COLOR;
          return (
            <div key={entry.label} className="flex items-center gap-3">
              <div className="w-20 shrink-0 truncate text-xs text-ink-secondary dark:text-ink-secondary-dark">
                {entry.label}
              </div>
              <div className="relative h-3 flex-1 rounded-full bg-line-hairline/50 dark:bg-line-hairline-dark/50">
                <div
                  className="h-3 rounded-full transition-all"
                  style={{ width: `${pct}%`, backgroundColor: color }}
                />
              </div>
              <div className="w-8 shrink-0 text-right text-xs tabular-nums text-ink-muted">
                {entry.count}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function difficultyColor(index: number): string {
  const ramp = ["#86b6ef", "#3987e5", "#184f95"];
  return ramp[index] ?? DEFAULT_COLOR;
}
