"use client";

import { Bell, Bot, ChevronDown, Menu, Search } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/status-badge";
import type { NavId } from "@/lib/types";

const titles: Record<NavId, { title: string; subtitle: string }> = {
  pulse: { title: "Pulse", subtitle: "War Room dos sócios" }, sell: { title: "Sell", subtitle: "SDR Operating Queue" },
  ship: { title: "Ship", subtitle: "CTT Fulfillment Control" }, stock: { title: "Stock", subtitle: "Inventory Intelligence" },
  growth: { title: "Growth", subtitle: "Ads & Scale Control" }, intel: { title: "Intel", subtitle: "Narrative Business Intelligence" },
  admin: { title: "Admin", subtitle: "Workspace Control Panel" },
};

export function Topbar({ active, onOpenPalette, onOpenAi, onOpenMobile }: { active: NavId; onOpenPalette: () => void; onOpenAi: () => void; onOpenMobile: () => void }) {
  const meta = titles[active];
  return (
    <header className="app-topbar">
      <Button variant="ghost" size="icon" className="text-zinc-400 lg:hidden" onClick={onOpenMobile}><Menu /></Button>
      <div className="min-w-0"><div className="flex items-center gap-2"><h1 className="truncate text-sm font-semibold text-zinc-100">{meta.title}</h1><StatusBadge tone="success">Ao vivo</StatusBadge></div><p className="truncate text-[10px] text-zinc-600">{meta.subtitle}</p></div>
      <button className="command-trigger" onClick={onOpenPalette}><Search className="size-3.5" /><span className="hidden sm:inline">Pesquisar ou executar uma ação…</span><span className="sm:hidden">Comando…</span><kbd>Ctrl K</kbd></button>
      <div className="ml-auto flex items-center gap-1.5">
        <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-[#FFD76A]" onClick={onOpenAi} aria-label="Abrir ConvergeLABS AI Layer"><Bot /></Button>
        <Button variant="ghost" size="icon" className="relative text-zinc-500" aria-label="Notificações"><Bell /><span className="absolute right-2 top-1.5 size-1.5 rounded-full bg-[#F5C542]" /></Button>
        <div className="mx-1 hidden h-6 w-px bg-white/[0.07] sm:block" />
        <button className="hidden items-center gap-2 rounded-lg px-1.5 py-1 hover:bg-white/[0.04] sm:flex">
          <Avatar className="size-7 border border-[#F5C542]/20"><AvatarFallback className="bg-[#F5C542]/10 text-[9px] font-semibold text-[#FFD76A]">GM</AvatarFallback></Avatar>
          <div className="text-left"><p className="text-[10px] font-medium text-zinc-200">Gonçalo Melo</p><p className="text-[8px] uppercase tracking-wider text-zinc-600">Partner</p></div><ChevronDown className="size-3 text-zinc-600" />
        </button>
      </div>
    </header>
  );
}
