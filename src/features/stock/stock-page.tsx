"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { Boxes, CircleDollarSign, Gauge, PackageX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/data-table";
import { FeatureHeader } from "@/components/feature-header";
import { StatusBadge } from "@/components/status-badge";
import { criticalSkus, idleCapital, totalStockValue } from "@/lib/calculations";
import { skus } from "@/lib/mock-data";
import { euro, number } from "@/lib/format";
import type { Sku, Tone } from "@/lib/types";

const decisionTone: Record<Sku["decision"], Tone> = { Escalar: "success", Manter: "warning", Pausar: "danger" };

export function StockPage() {
  const columns: ColumnDef<Sku>[] = [
    { accessorKey: "sku", header: "SKU", cell: ({ row }) => <span className="font-mono text-[10px] text-zinc-500">{row.original.sku}</span> },
    { accessorKey: "name", header: "Produto", cell: ({ row }) => <div><p className="font-medium text-zinc-200">{row.original.name}</p><p className="text-[9px] text-zinc-600">{row.original.category}</p></div> },
    { accessorKey: "stock", header: "Stock", cell: ({ row }) => <span className={row.original.stock <= row.original.minimum ? "font-semibold text-red-300" : "text-zinc-200"}>{number(row.original.stock)} un.</span> },
    { accessorKey: "minimum", header: "Mínimo", cell: ({ row }) => <span className="text-zinc-500">{row.original.minimum}</span> },
    { accessorKey: "daysOfStock", header: "Days of stock", cell: ({ row }) => <div className="flex items-center gap-2"><span className="w-8 tabular-nums">{row.original.daysOfStock}d</span><div className="h-1 w-16 rounded bg-white/[0.05]"><div className={`h-full rounded ${row.original.daysOfStock < 7 ? "bg-red-400" : row.original.daysOfStock > 60 ? "bg-amber-400" : "bg-emerald-400"}`} style={{ width: `${Math.min(100, row.original.daysOfStock)}%` }} /></div></div> },
    { accessorKey: "unitCost", header: "Custo", cell: ({ row }) => <span className="tabular-nums">{euro(row.original.unitCost, true)}</span> },
    { accessorKey: "profit", header: "Lucro", cell: ({ row }) => <span className="font-medium text-zinc-200 tabular-nums">{euro(row.original.profit)}</span> },
    { accessorKey: "decision", header: "Decisão", cell: ({ row }) => <StatusBadge tone={decisionTone[row.original.decision]}>{row.original.decision}</StatusBadge> },
  ];

  return (
    <div className="page-stack">
      <FeatureHeader eyebrow="Stock" title="Inventory Intelligence" description="Inventário orientado à decisão: proteger campeões, evitar ruptura e libertar capital parado sem permitir stock negativo." actions={<><Button variant="outline" className="border-white/[0.08] bg-transparent">Exportar CSV</Button><Button className="bg-[#F5C542] text-[#0a0a0c] hover:bg-[#FFD76A]"><Boxes />Movimento mock</Button></>} />
      <section className="signal-grid">
        {[{ icon: Boxes, label: "SKUs ativos", value: skus.length.toString(), note: "4 categorias", tone: "accent" }, { icon: PackageX, label: "Stock crítico", value: criticalSkus.length.toString(), note: "2 abaixo do mínimo", tone: "danger" }, { icon: CircleDollarSign, label: "Capital em stock", value: euro(totalStockValue), note: `${euro(idleCapital)} potencialmente parado`, tone: "warning" }, { icon: Gauge, label: "Days of stock", value: "32d", note: "mediana do portefólio", tone: "info" }].map((item) => { const Icon = item.icon; return <article className="signal-card" key={item.label}><div className="flex items-start justify-between"><Icon className={`size-4 ${item.tone === "danger" ? "text-red-400" : item.tone === "info" ? "text-sky-400" : "text-[#F5C542]"}`} /><StatusBadge tone={item.tone as Tone}>{item.note.split(" ")[0]}</StatusBadge></div><p className="mt-4 text-[22px] font-semibold tracking-tight text-white tabular-nums">{item.value}</p><p className="metric-label mt-1">{item.label}</p><p className="mt-3 text-[10px] text-zinc-600">{item.note}</p></article>; })}
      </section>
      <section className="panel">
        <div className="panel-heading"><div><p className="panel-title">Produtos e decisão operacional</p><p className="panel-subtitle">Dados mockados · ordenados por risco e contribuição</p></div><div className="flex gap-2"><StatusBadge tone="success">Escalar 2</StatusBadge><StatusBadge tone="warning">Manter 4</StatusBadge><StatusBadge tone="danger">Pausar 2</StatusBadge></div></div>
        <DataTable data={[...skus].sort((a, b) => (a.stock <= a.minimum ? -1 : 1) - (b.stock <= b.minimum ? -1 : 1))} columns={columns} />
      </section>
      <div className="grid gap-3 xl:grid-cols-3">
        {[{ title: "Escalar", tone: "success" as Tone, text: "Cuban 8mm e Pulseira Cuban combinam margem, procura e cobertura de stock.", items: ["+15% de budget", "Monitorizar CPO 72h"] }, { title: "Manter", tone: "warning" as Tone, text: "Tennis vende bem, mas a cobertura atual não suporta um pico sem reposição.", items: ["Repor 18 unidades", "Sem aumento de ads"] }, { title: "Pausar", tone: "danger" as Tone, text: "Pendente Crown está zerado e Rope 5mm imobiliza capital há 96 dias.", items: ["Pausar oferta Crown", "Liquidar Rope com bundle"] }].map((decision) => <section className="panel" key={decision.title}><StatusBadge tone={decision.tone}>{decision.title}</StatusBadge><p className="mt-4 text-[11px] leading-5 text-zinc-300">{decision.text}</p><ul className="mt-4 space-y-2">{decision.items.map((item) => <li className="flex items-center gap-2 text-[10px] text-zinc-500" key={item}><span className="size-1 rounded-full bg-[#F5C542]" />{item}</li>)}</ul></section>)}
      </div>
    </div>
  );
}
