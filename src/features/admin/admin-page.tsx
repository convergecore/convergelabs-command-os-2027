"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { Activity, CircleCheck, Database, Radio, RefreshCw, ShieldCheck, Users, Webhook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/data-table";
import { FeatureHeader } from "@/components/feature-header";
import { StatusBadge } from "@/components/status-badge";
import { auditEntries, mockUsers, systemEvents } from "@/lib/mock-data";
import type { AuditEntry, SystemEvent, Tone } from "@/lib/types";

const auditTone: Record<AuditEntry["result"], Tone> = { Sucesso: "success", Negado: "danger", Aviso: "warning" };
const eventTone: Record<SystemEvent["severity"], Tone> = { Info: "info", Aviso: "warning", Crítico: "danger" };

export function AdminPage() {
  const auditColumns: ColumnDef<AuditEntry>[] = [
    { accessorKey: "at", header: "Data", cell: ({ row }) => <span className="text-[10px] text-zinc-500">{row.original.at}</span> },
    { accessorKey: "actor", header: "Actor", cell: ({ row }) => <div><p className="text-zinc-300">{row.original.actor}</p><p className="text-[9px] uppercase text-zinc-600">{row.original.role}</p></div> },
    { accessorKey: "action", header: "Ação", cell: ({ row }) => <span className="text-zinc-400">{row.original.action}</span> },
    { accessorKey: "result", header: "Resultado", cell: ({ row }) => <StatusBadge tone={auditTone[row.original.result]}>{row.original.result}</StatusBadge> },
  ];
  const eventColumns: ColumnDef<SystemEvent>[] = [
    { accessorKey: "at", header: "Hora", cell: ({ row }) => <span className="font-mono text-[9px] text-zinc-600">{row.original.at}</span> },
    { accessorKey: "source", header: "Origem", cell: ({ row }) => <span className="font-mono text-[9px] text-sky-300">{row.original.source}</span> },
    { accessorKey: "event", header: "Evento", cell: ({ row }) => <span className="text-zinc-400">{row.original.event}</span> },
    { accessorKey: "severity", header: "Severidade", cell: ({ row }) => <StatusBadge tone={eventTone[row.original.severity]}>{row.original.severity}</StatusBadge> },
  ];

  return (
    <div className="page-stack">
      <FeatureHeader eyebrow="Admin" title="Workspace Control Panel" description="hPanel moderno para governança do workspace RealHype, utilizadores, eventos e saúde da plataforma — tudo em modo visual mockado." actions={<Button className="bg-[#F5C542] text-[#0a0a0c] hover:bg-[#FFD76A]"><RefreshCw />Correr health check</Button>} />
      <section className="admin-hero"><div><div className="flex items-center gap-2"><div className="flex size-10 items-center justify-center rounded-lg bg-[#F5C542]/10 text-sm font-bold text-[#FFD76A]">RH</div><div><h3 className="text-sm font-medium text-white">RealHype</h3><p className="text-[10px] text-zinc-600">Direct Commerce / Instagram Sales / CTT Portugal</p></div></div><div className="mt-5 flex flex-wrap gap-2"><StatusBadge tone="success">Workspace ativo</StatusBadge><StatusBadge tone="neutral">Europe/Lisbon</StatusBadge><StatusBadge tone="neutral">EUR · pt-PT</StatusBadge></div></div><div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{[{ l: "Plano", v: "Prototype" }, { l: "Users", v: "3" }, { l: "Ambiente", v: "Local" }, { l: "Build", v: "2027.0" }].map((item) => <div key={item.l} className="rounded-lg border border-white/[0.06] bg-black/10 px-4 py-3"><p className="text-[8px] uppercase tracking-wider text-zinc-600">{item.l}</p><p className="mt-1 text-xs font-medium text-zinc-200">{item.v}</p></div>)}</div></section>
      <section className="signal-grid">
        {[{ icon: Database, label: "Database", value: "Mock local", status: "Sem Neon", tone: "neutral" as Tone }, { icon: Webhook, label: "Webhooks", value: "Desligados", status: "0 endpoints", tone: "neutral" as Tone }, { icon: Radio, label: "Instagram / CTT", value: "Simulado", status: "Sem integração", tone: "info" as Tone }, { icon: Activity, label: "System health", value: "Operacional", status: "UI 100%", tone: "success" as Tone }].map((item) => { const Icon = item.icon; return <article className="signal-card" key={item.label}><div className="flex items-start justify-between"><Icon className="size-4 text-[#F5C542]" /><StatusBadge tone={item.tone}>{item.status}</StatusBadge></div><p className="mt-4 text-[17px] font-semibold text-white">{item.value}</p><p className="metric-label mt-1">{item.label}</p><p className="mt-3 text-[9px] text-zinc-600">Configuração segura para Sprint 0</p></article>; })}
      </section>
      <div className="grid gap-3 xl:grid-cols-[.75fr_1.25fr]">
        <section className="panel"><div className="panel-heading"><div><p className="panel-title">Users & roles</p><p className="panel-subtitle">Perfis totalmente fictícios</p></div><Button size="sm" variant="outline" className="border-white/[0.08] bg-transparent"><Users />Convidar mock</Button></div><div className="space-y-2">{mockUsers.map((user) => <div key={user.email} className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-white/[0.015] p-3"><div className="flex size-8 items-center justify-center rounded-full bg-[#F5C542]/10 text-[9px] font-medium text-[#FFD76A]">{user.name.split(" ").map((word) => word[0]).join("").slice(0, 2)}</div><div className="min-w-0 flex-1"><p className="truncate text-[10px] text-zinc-300">{user.name}</p><p className="truncate text-[8px] text-zinc-600">{user.email}</p></div><StatusBadge tone={user.role === "Partner" ? "accent" : "info"}>{user.role}</StatusBadge></div>)}</div><div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-400/10 bg-emerald-400/[0.035] px-3 py-2 text-[9px] text-emerald-200/70"><ShieldCheck className="size-3.5" />RBAC futuro: partner, sdr, ops e bi.</div></section>
        <section className="panel"><div className="panel-heading"><div><p className="panel-title">System health</p><p className="panel-subtitle">Checks visuais, sem chamadas externas</p></div><StatusBadge tone="success">6/6 OK</StatusBadge></div><div className="grid gap-2 sm:grid-cols-2">{["Next.js render", "Client hydration", "Mock dataset", "Charts", "Command Palette", "Responsive shell"].map((check) => <div key={check} className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.015] px-3 py-2.5"><span className="text-[10px] text-zinc-400">{check}</span><span className="flex items-center gap-1 text-[9px] text-emerald-300"><CircleCheck className="size-3" />Saudável</span></div>)}</div><div className="mt-4 rounded-lg border border-white/[0.06] bg-black/10 p-3"><div className="flex items-center justify-between text-[9px] text-zinc-600"><span>Render budget</span><span>42 / 100 ms</span></div><div className="mt-2 h-1 rounded bg-white/[0.05]"><div className="h-full w-[42%] rounded bg-emerald-400" /></div></div></section>
      </div>
      <section className="panel"><div className="panel-heading"><div><p className="panel-title">Audit log</p><p className="panel-subtitle">Ações e controlo de permissões mockados</p></div></div><DataTable data={auditEntries} columns={auditColumns} /></section>
      <section className="panel"><div className="panel-heading"><div><p className="panel-title">Event log</p><p className="panel-subtitle">Eventos operacionais de fontes simuladas</p></div></div><DataTable data={systemEvents} columns={eventColumns} /></section>
    </div>
  );
}
