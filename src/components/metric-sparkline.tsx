"use client";

import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { ClientChart } from "@/components/client-chart";

export function MetricSparkline({ data, tone = "#F5C542" }: { data: number[]; tone?: string }) {
  const values = data.map((value, index) => ({ index, value }));
  return (
    <div className="h-10 w-24" aria-hidden="true">
      <ClientChart><ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <AreaChart data={values} margin={{ top: 5, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={`spark-${tone.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={tone} stopOpacity={0.28} />
              <stop offset="95%" stopColor={tone} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area type="monotone" dataKey="value" stroke={tone} strokeWidth={1.7} fill={`url(#spark-${tone.replace("#", "")})`} isAnimationActive={false} />
        </AreaChart>
      </ResponsiveContainer></ClientChart>
    </div>
  );
}
