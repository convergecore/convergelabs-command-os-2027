"use client";

import { useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { AlertTriangle, Check, MapPinCheck, PackageCheck, Printer, ScanLine, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/data-table";
import { FeatureHeader } from "@/components/feature-header";
import { StatusBadge } from "@/components/status-badge";
import { orders } from "@/lib/mock-data";
import { euro } from "@/lib/format";
import type { CttStage, Order, Tone } from "@/lib/types";

const stages: CttStage[] = ["Novo", "Validar", "Embalar", "Etiquetar", "Postado", "Entregue"];
const riskTone = (risk: number): Tone => risk >= 75 ? "danger" : risk >= 55 ? "warning" : "success";

export function ShipPage() {
  const [notice, setNotice] = useState("Pipeline sincronizado com dados CTT simulados.");
  const columns: ColumnDef<Order>[] = [
    { accessorKey: "id", header: "Pedido", cell: ({ row }) => <span className="font-medium text-white">{row.original.id}</span> },
    { accessorKey: "customer", header: "Cliente", cell: ({ row }) => <div><p className="text-zinc-300">{row.original.customer}</p><p className="text-[9px] text-zinc-600">{row.original.city}</p></div> },
    { accessorKey: "stage", header: "Pipeline", cell: ({ row }) => <StatusBadge tone={row.original.stage === "Entregue" ? "success" : "info"}>{row.original.stage}</StatusBadge> },
    { accessorKey: "addressValid", header: "Morada PT", cell: ({ row }) => row.original.addressValid ? <span className="flex items-center gap-1 text-[10px] text-emerald-300"><Check className="size-3" />Validada</span> : <span className="flex items-center gap-1 text-[10px] text-red-300"><AlertTriangle className="size-3" />Rever</span> },
    { accessorKey: "risk", header: "Risco", cell: ({ row }) => <StatusBadge tone={riskTone(row.original.risk)}>{row.original.risk}/100</StatusBadge> },
    { accessorKey: "tracking", header: "Tracking mock", cell: ({ row }) => <span className="font-mono text-[9px] text-zinc-500">{row.original.tracking}</span> },
    { accessorKey: "total", header: "Total", cell: ({ row }) => <span className="tabular-nums text-zinc-200">{euro(row.original.total, true)}</span> },
    { id: "actions", header: "Ação", cell: ({ row }) => <Button size="xs" variant="outline" className="border-white/[0.08] bg-transparent text-[9px]" onClick={() => setNotice(`Etiqueta mockada para ${row.original.id}. Nenhum pedido CTT foi criado.`)}><Printer />Etiqueta</Button> },
  ];

  return (
    <div className="page-stack">
      <FeatureHeader eyebrow="Ship" title="CTT Fulfillment Control" description="Do pedido novo à entrega: validação de morada, risco logístico e tracking visível numa única fila operacional." actions={<Button className="bg-[#F5C542] text-[#0a0a0c] hover:bg-[#FFD76A]" onClick={() => setNotice("Lote de etiquetas gerado em modo mock. Nenhum ficheiro CTT real foi criado.")}><Printer />Gerar etiquetas</Button>} />
      <section className="panel">
        <div className="panel-heading"><div><p className="panel-title">Pipeline CTT</p><p className="panel-subtitle">8 pedidos mockados · Portugal Continental</p></div><span className="text-[10px] text-zinc-600" aria-live="polite">{notice}</span></div>
        <div className="pipeline-grid">
          {stages.map((stage, index) => { const count = orders.filter((order) => order.stage === stage).length; return <div key={stage} className="pipeline-stage"><div className="flex items-center justify-between"><span className="flex size-6 items-center justify-center rounded-md border border-white/[0.07] bg-white/[0.025] text-[9px] text-zinc-500">0{index + 1}</span><span className="text-lg font-semibold text-white tabular-nums">{count}</span></div><p className="mt-4 text-[10px] font-medium text-zinc-300">{stage}</p><div className="mt-2 h-1 rounded-full bg-white/[0.05]"><div className="h-full rounded-full bg-[#F5C542]" style={{ width: `${Math.max(16, count * 42)}%` }} /></div></div>; })}
        </div>
      </section>
      <section className="signal-grid">
        <article className="signal-card"><MapPinCheck className="size-4 text-[#F5C542]" /><p className="mt-4 text-[22px] font-semibold text-white">75%</p><p className="metric-label mt-1">Moradas validadas</p><p className="mt-3 text-[10px] text-zinc-600">2 exigem confirmação humana</p></article>
        <article className="signal-card"><AlertTriangle className="size-4 text-red-400" /><p className="mt-4 text-[22px] font-semibold text-white">3</p><p className="metric-label mt-1">Risco elevado</p><p className="mt-3 text-[10px] text-zinc-600">score CTT ≥ 65</p></article>
        <article className="signal-card"><Truck className="size-4 text-sky-400" /><p className="mt-4 text-[22px] font-semibold text-white">1,8 dias</p><p className="metric-label mt-1">Tempo de expedição</p><p className="mt-3 text-[10px] text-emerald-400">-0,3d vs. semana anterior</p></article>
        <article className="signal-card"><PackageCheck className="size-4 text-emerald-400" /><p className="mt-4 text-[22px] font-semibold text-white">94,2%</p><p className="metric-label mt-1">Taxa de entrega</p><p className="mt-3 text-[10px] text-zinc-600">estimativa sobre mock</p></article>
      </section>
      <section className="panel">
        <div className="panel-heading"><div><p className="panel-title">Fila de fulfillment</p><p className="panel-subtitle">Ordenada por score de risco e etapa</p></div><Button size="sm" variant="outline" className="border-white/[0.08] bg-transparent"><ScanLine />Ler tracking</Button></div>
        <DataTable data={[...orders].sort((a, b) => b.risk - a.risk)} columns={columns} />
      </section>
      <div className="grid gap-3 xl:grid-cols-2">
        <section className="panel"><div className="panel-heading"><div><p className="panel-title">Validação de morada PT</p><p className="panel-subtitle">Regras visuais mockadas</p></div><StatusBadge tone="warning">2 pendentes</StatusBadge></div><div className="space-y-2">{[{ label: "Código postal 4+3", value: "6/8", ok: false }, { label: "Distrito reconhecido", value: "8/8", ok: true }, { label: "Telefone PT válido", value: "7/8", ok: false }, { label: "Nome no destinatário", value: "8/8", ok: true }].map((rule) => <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.015] px-3 py-2.5" key={rule.label}><span className="text-[10px] text-zinc-400">{rule.label}</span><span className={`text-[10px] ${rule.ok ? "text-emerald-300" : "text-amber-300"}`}>{rule.value}</span></div>)}</div></section>
        <section className="panel"><div className="panel-heading"><div><p className="panel-title">Risco operacional</p><p className="panel-subtitle">Próximas intervenções</p></div></div><div className="space-y-3">{orders.filter((order) => order.risk >= 65).map((order) => <div key={order.id} className="flex items-center gap-3"><div className="flex size-8 items-center justify-center rounded-lg bg-red-400/[0.07] text-red-300"><AlertTriangle className="size-3.5" /></div><div className="min-w-0 flex-1"><p className="text-[11px] text-zinc-300">{order.id} · {order.customer}</p><p className="text-[9px] text-zinc-600">{order.addressValid ? "Atraso de tracking simulado" : "Morada requer validação"}</p></div><StatusBadge tone={riskTone(order.risk)}>{order.risk}</StatusBadge></div>)}</div></section>
      </div>
    </div>
  );
}
