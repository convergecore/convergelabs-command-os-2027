"use client";

import { Activity, Boxes, BrainCircuit, ChevronsLeft, ChevronsRight, Megaphone, Settings2, ShoppingBag, Truck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import type { NavId } from "@/lib/types";

const navigation = [
  { id: "pulse" as const, label: "Pulse", caption: "War Room", icon: Activity },
  { id: "sell" as const, label: "Sell", caption: "SDR Queue", icon: ShoppingBag },
  { id: "ship" as const, label: "Ship", caption: "CTT Ops", icon: Truck },
  { id: "stock" as const, label: "Stock", caption: "Inventory", icon: Boxes },
  { id: "growth" as const, label: "Growth", caption: "Ads & Scale", icon: Megaphone },
  { id: "intel" as const, label: "Intel", caption: "Narrative BI", icon: BrainCircuit },
  { id: "admin" as const, label: "Admin", caption: "Control Panel", icon: Settings2 },
];

export function Sidebar({ active, onNavigate, collapsed, onToggle, mobileOpen, onMobileClose }: { active: NavId; onNavigate: (id: NavId) => void; collapsed: boolean; onToggle: () => void; mobileOpen: boolean; onMobileClose: () => void }) {
  return (
    <>
      {mobileOpen && <button className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden" aria-label="Fechar navegação" onClick={onMobileClose} />}
      <aside className={cn("app-sidebar", collapsed && "app-sidebar-collapsed", mobileOpen && "app-sidebar-mobile-open")}>
        <div className="flex h-16 items-center border-b border-white/[0.07] px-3">
          <div className="brand-mark"><span>C</span></div>
          {!collapsed && <div className="ml-2.5 min-w-0"><p className="truncate text-[13px] font-semibold tracking-tight text-white">Converge<span className="text-[#F5C542]">LABS</span></p><p className="truncate text-[9px] font-medium tracking-[0.14em] text-zinc-600">COMMAND OS 2027</p></div>}
          <Button variant="ghost" size="icon-sm" className="ml-auto text-zinc-500 lg:hidden" onClick={onMobileClose}><X /></Button>
        </div>
        <div className={cn("mx-3 mt-3 rounded-lg border border-white/[0.07] bg-white/[0.025] p-2.5", collapsed && "mx-2 p-2")}>
          <div className="flex items-center gap-2">
            <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-[#F5C542]/10 text-[10px] font-bold text-[#FFD76A]">RH</div>
            {!collapsed && <div className="min-w-0"><p className="truncate text-[11px] font-medium text-zinc-200">RealHype</p><p className="truncate text-[9px] text-zinc-600">Direct Commerce · PT</p></div>}
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto px-2 py-4" aria-label="Navegação principal">
          {!collapsed && <p className="mb-2 px-2 text-[8px] font-semibold uppercase tracking-[0.18em] text-zinc-700">Operação</p>}
          <div className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const button = (
                <button key={item.id} onClick={() => { onNavigate(item.id); onMobileClose(); }} className={cn("nav-item", active === item.id && "nav-item-active", collapsed && "justify-center px-0")} aria-current={active === item.id ? "page" : undefined}>
                  <Icon className="size-[17px] shrink-0" />
                  {!collapsed && <span className="min-w-0 text-left"><span className="block text-[12px] font-medium">{item.label}</span><span className="block truncate text-[9px] text-zinc-600">{item.caption}</span></span>}
                </button>
              );
              return collapsed ? <Tooltip key={item.id}><TooltipTrigger render={button} /><TooltipContent side="right">{item.label}</TooltipContent></Tooltip> : button;
            })}
          </div>
        </nav>
        <div className="border-t border-white/[0.07] p-2">
          {!collapsed && <div className="mb-2 flex items-center gap-2 rounded-lg px-2 py-2"><span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-40" /><span className="relative inline-flex size-2 rounded-full bg-emerald-400" /></span><div><p className="text-[10px] text-zinc-300">Sistema operacional</p><p className="text-[9px] text-zinc-600">Dados 100% mockados</p></div></div>}
          <Button variant="ghost" size={collapsed ? "icon" : "sm"} className={cn("hidden w-full text-zinc-500 hover:text-white lg:flex", !collapsed && "justify-start")} onClick={onToggle}>
            {collapsed ? <ChevronsRight /> : <><ChevronsLeft /><span>Recolher sidebar</span></>}
          </Button>
        </div>
      </aside>
    </>
  );
}
