"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { AlertTriangle, ArrowUpRight, Gauge, Megaphone, MessagesSquare, ShoppingCart } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { ClientChart } from "@/components/client-chart";
import { DataTable } from "@/components/data-table";
import { FeatureHeader } from "@/components/feature-header";
import { StatusBadge } from "@/components/status-badge";
import { costPerConversation, costPerOrder, growthTotals, realRoas, scaleDecision } from "@/lib/calculations";
import { campaigns } from "@/lib/mock-data";
import { euro } from "@/lib/format";
import type { Campaign, Tone } from "@/lib/types";

const statusTone: Record<Campaign["status"], Tone> = { Ativa: "success", Observação: "warning", Pausada: "danger" };

export function GrowthPage() {
  const columns: ColumnDef<Campaign>[] = [
    { accessorKey: "name", header: "Campanha", cell: ({ row }) => <div><p className="font-medium text-zinc-200">{row.original.name}</p><p className="text-[9px] text-zinc-600">{row.original.id} · Instagram mock</p></div> },
    { accessorKey: "status", header: "Estado", cell: ({ row }) => <StatusBadge tone={statusTone[row.original.status]}>{row.original.status}</StatusBadge> },
    { accessorKey: "spend", header: "Spend", cell: ({ row }) => <span className="tabular-nums">{euro(row.original.spend)}</span> },
    { accessorKey: "conversations", header: "Conversas", cell: ({ row }) => <span className="tabular-nums">{row.original.conversations}</span> },
    { accessorKey: "orders", header: "Pedidos", cell: ({ row }) => <span className="tabular-nums">{row.original.orders}</span> },
    { id: "cpo", header: "Custo/pedido", cell: ({ row }) => <span className="tabular-nums">{euro(row.original.spend / row.original.orders, true)}</span> },
    { id: "roas", header: "ROAS real", cell: ({ row }) => <span className="font-medium text-zinc-200 tabular-nums">{(row.original.revenue / row.original.spend).toFixed(2)}x</span> },
    { accessorKey: "attributedProfit", header: "Lucro atrib.", cell: ({ row }) => <span className={`font-medium tabular-nums ${row.original.attributedProfit < 0 ? "text-red-300" : "text-emerald-300"}`}>{euro(row.original.attributedProfit)}</span> },
  ];
  const chart = campaigns.map((campaign) => ({ name: campaign.name.split("·")[0].trim(), spend: campaign.spend, profit: campaign.attributedProfit }));
  return (
    <div className="page-stack">
      <FeatureHeader eyebrow="Growth" title="Ads & Scale Control" description="Performance de media ligada a lucro atribuído, stock e operação — sem confundir conversa barata com crescimento saudável." actions={<Button className="bg-[#F5C542] text-[#0a0a0c] hover:bg-[#FFD76A]"><ArrowUpRight />Simular escala</Button>} />
      <section className="signal-grid">
        {[{ icon: MessagesSquare, label: "Custo por conversa", value: euro(costPerConversation, true), note: "1.748 conversas", tone: "info" as Tone }, { icon: ShoppingCart, label: "Custo por pedido", value: euro(costPerOrder, true), note: "167 pedidos", tone: "accent" as Tone }, { icon: Gauge, label: "ROAS real", value: `${realRoas.toFixed(2)}x`, note: "receita / spend", tone: "success" as Tone }, { icon: Megaphone, label: "Decisão de escala", value: scaleDecision, note: "+15% Cuban", tone: "success" as Tone }].map((item) => { const Icon = item.icon; return <article className="signal-card" key={item.label}><div className="flex items-start justify-between"><Icon className="size-4 text-[#F5C542]" /><StatusBadge tone={item.tone}>{item.note.split(" ")[0]}</StatusBadge></div><p className="mt-4 text-[22px] font-semibold tracking-tight text-white tabular-nums">{item.value}</p><p className="metric-label mt-1">{item.label}</p><p className="mt-3 text-[10px] text-zinc-600">{item.note}</p></article>; })}
      </section>
      <div className="grid gap-3 xl:grid-cols-[1.35fr_.65fr]">
        <section className="panel min-h-[330px]"><div className="panel-heading"><div><p className="panel-title">Spend vs lucro atribuído</p><p className="panel-subtitle">Leitura económica por campanha · EUR</p></div><span className="text-[10px] text-zinc-600">Spend total {euro(growthTotals.spend)}</span></div><div className="h-[260px]"><ClientChart><ResponsiveContainer width="100%" height="100%" minWidth={0}><BarChart data={chart} margin={{ top: 10, right: 5, left: -15, bottom: 0 }}><CartesianGrid stroke="#202027" vertical={false} /><XAxis dataKey="name" tick={{ fill: "#6b7280", fontSize: 9 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: "#6b7280", fontSize: 9 }} axisLine={false} tickLine={false} /><Tooltip contentStyle={{ background: "#18181d", border: "1px solid #2a2a35", borderRadius: 8, fontSize: 11 }} formatter={(value) => euro(Number(value))} /><Bar dataKey="spend" name="Spend" fill="#3f3f46" radius={[4, 4, 0, 0]} /><Bar dataKey="profit" name="Lucro" fill="#F5C542" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></ClientChart></div></section>
        <section className="panel border-amber-400/15 bg-amber-400/[0.025]"><div className="flex items-start gap-3"><div className="flex size-8 items-center justify-center rounded-lg bg-amber-400/10 text-amber-300"><AlertTriangle className="size-4" /></div><div><StatusBadge tone="warning">Falso positivo</StatusBadge><h3 className="mt-3 text-sm font-medium text-white">Creators · Urban PT</h3><p className="mt-2 text-[11px] leading-5 text-zinc-400">Parece vencedora pelo custo por conversa, mas o lucro atribuído cai quando entram ticket, devolução e suporte.</p></div></div><div className="mt-5 grid grid-cols-2 gap-2">{[{ l: "Custo/conversa", v: "2,34 €", good: true }, { l: "Custo/pedido", v: "38,33 €", good: false }, { l: "ROAS", v: "2,38x", good: false }, { l: "Lucro", v: "420 €", good: false }].map((item) => <div key={item.l} className="rounded-lg border border-white/[0.06] bg-black/10 p-2.5"><p className="text-[8px] uppercase tracking-wider text-zinc-600">{item.l}</p><p className={`mt-1 text-xs font-medium ${item.good ? "text-emerald-300" : "text-amber-300"}`}>{item.v}</p></div>)}</div><Button variant="outline" className="mt-4 w-full border-amber-400/15 bg-transparent text-amber-200">Rever atribuição</Button></section>
      </div>
      <section className="panel"><div className="panel-heading"><div><p className="panel-title">Campanhas e economia real</p><p className="panel-subtitle">Métricas mockadas · Instagram Sales</p></div></div><DataTable data={campaigns} columns={columns} /></section>
    </div>
  );
}
