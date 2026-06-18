"use client";

import { useState } from "react";
import { Clock3, Edit3, Flame, MessageCircle, PackagePlus, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FeatureHeader } from "@/components/feature-header";
import { StatusBadge } from "@/components/status-badge";
import { leads } from "@/lib/mock-data";
import { waitingTime } from "@/lib/format";
import type { LeadQueue } from "@/lib/types";

const queues: LeadQueue[] = ["Agir agora", "Em curso", "Follow-up"];

export function SellPage() {
  const [queue, setQueue] = useState<LeadQueue>("Agir agora");
  const [feedback, setFeedback] = useState("Fila priorizada por temperatura, intenção e tempo de espera.");
  const visible = leads.filter((lead) => lead.queue === queue);
  const act = (action: string, name: string) => setFeedback(`${action} mockado para ${name}. Nenhuma mensagem foi enviada.`);

  return (
    <div className="page-stack">
      <FeatureHeader eyebrow="Sell" title="SDR Operating Queue" description="Trabalho queue-first para responder ao Direct no momento certo, com temperatura explicável e drafts que exigem aprovação humana." actions={<Button className="bg-[#F5C542] text-[#0a0a0c] hover:bg-[#FFD76A]"><PackagePlus />Novo pedido</Button>} />
      <section className="signal-grid">
        {[{ label: "SLA primeiro toque", value: "18 min", note: "meta < 30 min", tone: "success" as const }, { label: "Leads sem resposta", value: "6", note: "3 acima de 45 min", tone: "warning" as const }, { label: "Leads quentes", value: "4", note: "temperatura ≥ 80", tone: "accent" as const }, { label: "Follow-ups devidos", value: "9", note: "hoje até 18:00", tone: "info" as const }].map((item) => <article className="signal-card" key={item.label}><div className="flex items-start justify-between"><div><p className="metric-label">{item.label}</p><p className="mt-2 text-[23px] font-semibold tracking-tight text-white tabular-nums">{item.value}</p></div><StatusBadge tone={item.tone}>{item.note.split(" ")[0]}</StatusBadge></div><p className="mt-3 text-[10px] text-zinc-600">{item.note}</p></article>)}
      </section>
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <Tabs value={queue} onValueChange={(value) => setQueue(value as LeadQueue)}><TabsList className="h-9 border border-white/[0.07] bg-[#111114] p-1">{queues.map((item) => <TabsTrigger key={item} value={item} className="h-7 px-3 text-[10px] data-active:bg-[#F5C542]/10 data-active:text-[#FFD76A]">{item}<span className="ml-1.5 rounded bg-white/[0.05] px-1 text-[8px]">{leads.filter((lead) => lead.queue === item).length}</span></TabsTrigger>)}</TabsList></Tabs>
        <p className="text-[10px] text-zinc-600" aria-live="polite">{feedback}</p>
      </div>
      <section className="grid gap-3 2xl:grid-cols-2">
        {visible.map((lead) => (
          <article key={lead.id} className="lead-card">
            <div className="flex items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-gradient-to-br from-[#F5C542]/20 to-transparent text-[10px] font-semibold text-[#FFD76A]">{lead.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}</div>
              <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><p className="text-[12px] font-medium text-white">{lead.name}</p><span className="text-[10px] text-zinc-600">{lead.handle}</span><StatusBadge tone={lead.temperature >= 85 ? "danger" : lead.temperature >= 75 ? "warning" : "info"}><Flame className="size-2.5" />{lead.temperature}</StatusBadge></div><p className="mt-1.5 text-[11px] text-zinc-300">“{lead.lastMessage}”</p><div className="mt-2 flex flex-wrap items-center gap-3 text-[9px] text-zinc-600"><span className="flex items-center gap-1"><Clock3 className="size-3" />há {waitingTime(lead.waitingMinutes)}</span><span>Owner · {lead.owner}</span><span>{lead.id}</span></div></div>
            </div>
            <div className="mt-4 grid gap-3 lg:grid-cols-[.8fr_1.2fr]">
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.018] p-3"><div className="flex items-center justify-between"><span className="text-[9px] font-semibold uppercase tracking-wider text-zinc-600">Temperatura</span><span className="text-xs font-semibold text-[#FFD76A]">{lead.temperature}/100</span></div><Progress value={lead.temperature} className="mt-2 h-1 bg-white/[0.05] [&_[data-slot=progress-indicator]]:bg-[#F5C542]" /><p className="mt-2 text-[9px] leading-4 text-zinc-500">{lead.reason}</p></div>
              <div className="rounded-lg border border-[#F5C542]/15 bg-[#F5C542]/[0.035] p-3"><div className="mb-2 flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-wider text-[#F5C542]"><Sparkles className="size-3" />AI Draft · mock</div><p className="text-[10px] leading-5 text-zinc-300">{lead.suggestedReply}</p></div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3"><Button size="sm" className="bg-[#F5C542] text-[#0a0a0c] hover:bg-[#FFD76A]" onClick={() => act("Envio", lead.name)}><Send />Enviar</Button><Button size="sm" variant="outline" className="border-white/[0.08] bg-transparent" onClick={() => act("Edição", lead.name)}><Edit3 />Editar</Button><Button size="sm" variant="outline" className="border-white/[0.08] bg-transparent" onClick={() => act("Pedido", lead.name)}><PackagePlus />Criar pedido</Button><Button size="sm" variant="ghost" className="text-zinc-400" onClick={() => act("Follow-up", lead.name)}><MessageCircle />Follow-up</Button></div>
          </article>
        ))}
      </section>
    </div>
  );
}
