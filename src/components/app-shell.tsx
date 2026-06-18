"use client";

import { useEffect, useState } from "react";
import { AiLayer } from "@/components/ai-layer";
import { CommandPalette } from "@/components/command-palette";
import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";
import { AdminPage } from "@/features/admin/admin-page";
import { GrowthPage } from "@/features/growth/growth-page";
import { IntelPage } from "@/features/intel/intel-page";
import { PulsePage } from "@/features/pulse/pulse-page";
import { SellPage } from "@/features/sell/sell-page";
import { ShipPage } from "@/features/ship/ship-page";
import { StockPage } from "@/features/stock/stock-page";
import { cn } from "@/lib/utils";
import type { NavId } from "@/lib/types";

export function AppShell() {
  const [active, setActive] = useState<NavId>("pulse");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((current) => !current);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const feature = {
    pulse: <PulsePage onOpenAi={() => setAiOpen(true)} />,
    sell: <SellPage />,
    ship: <ShipPage />,
    stock: <StockPage />,
    growth: <GrowthPage />,
    intel: <IntelPage onOpenAi={() => setAiOpen(true)} />,
    admin: <AdminPage />,
  }[active];

  const runAction = (page: NavId, ai?: boolean) => {
    setActive(page);
    if (ai) setAiOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-zinc-100">
      <Sidebar active={active} onNavigate={setActive} collapsed={collapsed} onToggle={() => setCollapsed((value) => !value)} mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <div className={cn("app-workspace", collapsed && "app-workspace-collapsed")}>
        <Topbar active={active} onOpenPalette={() => setPaletteOpen(true)} onOpenAi={() => setAiOpen(true)} onOpenMobile={() => setMobileOpen(true)} />
        <div className="demo-strip"><span className="size-1.5 rounded-full bg-[#F5C542]" /><strong>PROTOTYPE 2027</strong><span>Dados fictícios · Sem Neon · Sem integrações externas · Sem AI real</span></div>
        <main className="app-main">{feature}</main>
      </div>
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} onAction={runAction} />
      <AiLayer open={aiOpen} onOpenChange={setAiOpen} />
    </div>
  );
}
