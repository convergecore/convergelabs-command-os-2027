"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowRight, Check, CircleAlert, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ClientChart } from "@/components/client-chart";
import { FeatureHeader } from "@/components/feature-header";
import { SignalCard } from "@/components/signal-card";
import { StatusBadge } from "@/components/status-badge";
import { criticalSkus, dmConversion, riskyOrders, scaleChecks, scaleDecision, totalProfit, totalRevenue } from "@/lib/calculations";
import { funnelSeries, revenueSeries, skus } from "@/lib/mock-data";
import { euro, percent } from "@/lib/format";

const tooltipStyle = { background: "#18181d", border: "1px solid #2a2a35", borderRadius: 8, fontSize: 11 };

export function PulsePage({ onOpenAi }: { onOpenAi: () => void }) {
  return (
    <div className="page-stack">
      <FeatureHeader eyebrow="Pulse" title="War Room dos sócios" description="A leitura executiva da RealHype: dinheiro real, risco operacional e a próxima decisão que merece atenção." actions={<><Button variant="outline" className="border-white/[0.08] bg-white/[0.025] text-zinc-300">Exportar snapshot</Button><Button onClick={onOpenAi} className="bg-[#F5C542] text-[#0a0a0c] hover:bg-[#FFD76A]"><Sparkles />Abrir AI Brief</Button></>} />

      <section className="ai-brief">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#F5C542]/20 bg-[#F5C542]/10 text-[#FFD76A]"><Sparkles className="size-4" /></div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2"><p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#F5C542]">AI Brief · 18 Jun, 14:36</p><StatusBadge tone="accent">Heurístico</StatusBadge></div>
          <p className="mt-2 text-[13px] leading-6 text-zinc-200"><strong className="text-white">Pode escalar Cuban +15%.</strong> A margem simulada está saudável e há 18 dias de stock. Mantenha Tennis até repor inventário e valide dois pedidos CTT antes das 16:00.</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[10px] text-zinc-500"><span><b className="text-zinc-300">Causa</b> · mix de produto</span><span><b className="text-zinc-300">Impacto</b> · +620 €/mês</span><span><b className="text-zinc-300">Ação</b> · teste controlado 72h</span></div>
        </div>
        <Button variant="ghost" size="sm" onClick={onOpenAi} className="shrink-0 text-[#FFD76A]">Explicar <ArrowRight /></Button>
      </section>

      <section className="signal-grid">
        <SignalCard label="Lucro real estimado" value={euro(totalProfit)} delta={8.4} detail="vs. período anterior" data={[18, 22, 19, 26, 28, 31, 35]} />
        <SignalCard label="Conversão DM → pedido" value={percent(dmConversion)} delta={2.7} detail="meta 15,0%" data={[12, 13, 12.5, 14, 15, 16.2, 16.7]} tone="success" />
        <SignalCard label="Stock Risk" value={`${criticalSkus.length} SKUs`} delta={-12.0} detail="2 exigem reposição" data={[8, 7, 6, 6, 5, 4, 3]} tone="warning" />
        <SignalCard label="CTT Health" value={`${riskyOrders.length} em risco`} delta={-4.2} detail="de 8 pedidos ativos" data={[6, 5, 7, 6, 5, 5, 4]} tone="info" />
      </section>

      <div className="grid gap-3 xl:grid-cols-[1.55fr_.75fr]">
        <section className="panel min-h-[330px]">
          <div className="panel-heading"><div><p className="panel-title">Receita vs lucro</p><p className="panel-subtitle">Resultado diário mockado · EUR</p></div><div className="flex gap-4 text-[9px]"><span className="text-zinc-500"><i className="mr-1.5 inline-block size-1.5 rounded-full bg-[#F5C542]" />Receita</span><span className="text-zinc-500"><i className="mr-1.5 inline-block size-1.5 rounded-full bg-emerald-400" />Lucro</span></div></div>
          <div className="h-[260px] w-full">
            <ClientChart><ResponsiveContainer width="100%" height="100%" minWidth={0}><AreaChart data={revenueSeries} margin={{ top: 12, right: 8, left: -18, bottom: 0 }}><defs><linearGradient id="revenueGold" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#F5C542" stopOpacity={0.22} /><stop offset="95%" stopColor="#F5C542" stopOpacity={0} /></linearGradient><linearGradient id="profitGreen" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#22c55e" stopOpacity={0.16} /><stop offset="95%" stopColor="#22c55e" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#202027" vertical={false} /><XAxis dataKey="label" tick={{ fill: "#6b7280", fontSize: 9 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: "#6b7280", fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={(value) => `${value / 1000}k`} /><Tooltip contentStyle={tooltipStyle} formatter={(value) => euro(Number(value))} /><Area type="monotone" dataKey="revenue" name="Receita" stroke="#F5C542" fill="url(#revenueGold)" strokeWidth={2} /><Area type="monotone" dataKey="profit" name="Lucro" stroke="#22c55e" fill="url(#profitGreen)" strokeWidth={1.6} /></AreaChart></ResponsiveContainer></ClientChart>
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading"><div><p className="panel-title">Semáforo de escala</p><p className="panel-subtitle">5 guardrails operacionais</p></div><StatusBadge tone={scaleDecision === "ESCALAR" ? "success" : "warning"}>{scaleDecision}</StatusBadge></div>
          <div className="my-4 flex items-center justify-center"><div className="scale-ring"><span className="text-[9px] uppercase tracking-[0.16em] text-zinc-600">Decisão</span><strong className="mt-1 text-lg text-emerald-300">{scaleDecision}</strong><span className="text-[10px] text-zinc-500">+15% / 72h</span></div></div>
          <div className="space-y-2">{scaleChecks.map((check) => <div key={check.label} className="flex items-center gap-2 text-[10px] text-zinc-400">{check.ok ? <span className="flex size-4 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300"><Check className="size-2.5" /></span> : <span className="flex size-4 items-center justify-center rounded-full bg-red-400/10 text-red-300"><X className="size-2.5" /></span>}<span>{check.label}</span></div>)}</div>
        </section>
      </div>

      <div className="grid gap-3 xl:grid-cols-2">
        <section className="panel min-h-[300px]">
          <div className="panel-heading"><div><p className="panel-title">Funil DM → pedido</p><p className="panel-subtitle">Conversão por etapa · últimos 30 dias</p></div><StatusBadge tone="info">15,9% fim-a-fim</StatusBadge></div>
          <div className="h-[220px]"><ClientChart><ResponsiveContainer width="100%" height="100%" minWidth={0}><BarChart data={funnelSeries} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}><CartesianGrid stroke="#202027" vertical={false} /><XAxis dataKey="label" tick={{ fill: "#6b7280", fontSize: 9 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: "#6b7280", fontSize: 9 }} axisLine={false} tickLine={false} /><Tooltip contentStyle={tooltipStyle} /><Bar dataKey="value" radius={[4, 4, 0, 0]}>{funnelSeries.map((_, index) => <Cell key={index} fill={`rgba(245,197,66,${0.95 - index * 0.1})`} />)}</Bar></BarChart></ResponsiveContainer></ClientChart></div>
        </section>
        <section className="panel">
          <div className="panel-heading"><div><p className="panel-title">Lucro real por SKU</p><p className="panel-subtitle">Top contribuição de margem</p></div><span className="text-[10px] text-zinc-600">Receita {euro(totalRevenue)}</span></div>
          <div className="space-y-1">{skus.slice().sort((a, b) => b.profit - a.profit).slice(0, 5).map((sku, index) => <div key={sku.sku} className="group flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-white/[0.025]"><span className="w-4 text-[9px] text-zinc-700">0{index + 1}</span><div className="min-w-0 flex-1"><div className="flex justify-between gap-3"><p className="truncate text-[11px] text-zinc-300">{sku.name}</p><p className="text-[11px] font-medium text-white tabular-nums">{euro(sku.profit)}</p></div><div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.05]"><div className="h-full rounded-full bg-[#F5C542]" style={{ width: `${(sku.profit / skus[0].profit) * 100}%` }} /></div></div></div>)}</div>
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-amber-400/10 bg-amber-400/[0.04] px-3 py-2 text-[10px] text-amber-200/70"><CircleAlert className="size-3.5" />Rope 5mm imobiliza capital apesar de margem unitária positiva.</div>
        </section>
      </div>
    </div>
  );
}
