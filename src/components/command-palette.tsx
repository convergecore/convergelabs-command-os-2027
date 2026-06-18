"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, BarChart3, Bot, Boxes, FileText, Plus, Search, Settings2, Truck, Users } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { NavId } from "@/lib/types";

const actions = [
  { label: "Criar pedido", hint: "Sell", icon: Plus, page: "sell" as NavId },
  { label: "Ver leads quentes", hint: "6 leads acima de 80", icon: Users, page: "sell" as NavId },
  { label: "Ver stock crítico", hint: "3 SKUs precisam de atenção", icon: Boxes, page: "stock" as NavId },
  { label: "Ver pedidos CTT em risco", hint: "4 envios sinalizados", icon: Truck, page: "ship" as NavId },
  { label: "Gerar briefing", hint: "ConvergeLABS AI Layer · mock", icon: FileText, page: "intel" as NavId, ai: true },
  { label: "Simular escala ads", hint: "Cenários de Growth", icon: BarChart3, page: "growth" as NavId },
  { label: "Perguntar ao AI Layer", hint: "Respostas heurísticas", icon: Bot, page: "pulse" as NavId, ai: true },
  { label: "Abrir Admin", hint: "Workspace e sistema", icon: Settings2, page: "admin" as NavId },
  { label: "Rever alertas críticos", hint: "Pulse", icon: AlertTriangle, page: "pulse" as NavId },
];

export function CommandPalette({ open, onOpenChange, onAction }: { open: boolean; onOpenChange: (open: boolean) => void; onAction: (page: NavId, ai?: boolean) => void }) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => actions.filter((action) => `${action.label} ${action.hint}`.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <Dialog open={open} onOpenChange={(next) => { onOpenChange(next); if (!next) setQuery(""); }}>
      <DialogContent className="top-[18%] max-w-xl translate-y-0 border-white/[0.08] bg-[#111114]/98 p-0 shadow-2xl shadow-black/60 ring-0">
        <DialogHeader className="sr-only"><DialogTitle>Command Palette</DialogTitle><DialogDescription>Pesquisar e executar ações mockadas</DialogDescription></DialogHeader>
        <div className="flex items-center border-b border-white/[0.07] px-4"><Search className="size-4 text-zinc-500" /><Input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="O que pretende fazer?" className="h-13 border-0 bg-transparent text-sm shadow-none focus-visible:ring-0" /></div>
        <div className="max-h-[390px] overflow-y-auto p-2">
          <p className="px-2 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-zinc-600">Ações rápidas</p>
          {filtered.map((action) => { const Icon = action.icon; return (
            <button key={action.label} className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2.5 text-left hover:bg-white/[0.045] focus:bg-white/[0.045] focus:outline-none" onClick={() => { onAction(action.page, action.ai); onOpenChange(false); }}>
              <span className="flex size-8 items-center justify-center rounded-md border border-white/[0.07] bg-white/[0.025] text-zinc-400"><Icon className="size-4" /></span>
              <span className="flex-1"><span className="block text-xs font-medium text-zinc-200">{action.label}</span><span className="block text-[10px] text-zinc-600">{action.hint}</span></span>
              <span className="text-[9px] text-zinc-700">Enter</span>
            </button>
          ); })}
          {!filtered.length && <div className="py-12 text-center text-xs text-zinc-600">Nenhuma ação encontrada.</div>}
        </div>
        <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2 text-[9px] text-zinc-700"><span>Prototype · sem efeitos externos</span><span>↑↓ navegar · Enter abrir · Esc fechar</span></div>
      </DialogContent>
    </Dialog>
  );
}
