import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { MetricSparkline } from "@/components/metric-sparkline";
import { StatusBadge } from "@/components/status-badge";
import { cn } from "@/lib/utils";
import type { Tone } from "@/lib/types";

export function SignalCard({ label, value, delta, detail, data, tone = "accent" }: { label: string; value: string; delta: number; detail: string; data: number[]; tone?: Tone }) {
  const DeltaIcon = delta > 0 ? ArrowUpRight : delta < 0 ? ArrowDownRight : Minus;
  const deltaTone: Tone = delta > 0 ? "success" : delta < 0 ? "danger" : "neutral";
  const sparkTone = tone === "danger" ? "#ef4444" : tone === "success" ? "#22c55e" : tone === "info" ? "#38bdf8" : "#F5C542";

  return (
    <article className={cn("signal-card", tone === "danger" && "signal-card-danger")}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="metric-label">{label}</p>
          <p className="mt-2 text-[23px] font-semibold tracking-[-0.035em] text-white tabular-nums">{value}</p>
        </div>
        <MetricSparkline data={data} tone={sparkTone} />
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <StatusBadge tone={deltaTone} dot={false}><DeltaIcon className="size-3" />{Math.abs(delta).toFixed(1).replace(".", ",")}%</StatusBadge>
        <span className="truncate text-[10px] text-zinc-500">{detail}</span>
      </div>
    </article>
  );
}
