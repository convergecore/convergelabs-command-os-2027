"use client";

import { useState } from "react";
import { Bot, CornerDownLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { StatusBadge } from "@/components/status-badge";

const answers: Record<string, string> = {
  "Por que a margem caiu?": "A margem simulada caiu 2,4 p.p. sobretudo pela campanha Creators · Urban PT: gera conversas baratas, mas pedidos com ticket e lucro atribuído inferiores. Rever atribuição antes de pausar.",
  "Posso escalar ads?": "Pode escalar apenas Cuban · Always On em +15%. A margem, o stock de 18 dias e o custo por pedido suportam o teste. Tennis deve manter budget até repor stock.",
  "Qual SKU mais lucrativo?": "Corrente Cuban 8mm lidera com 3.145 € de lucro mockado e 60,4% de margem por SKU. O sinal é consistente com vendas e stock disponível.",
  "Quais pedidos CTT estão em risco?": "RH-4821 e RH-4786 exigem validação de morada. RH-4814 está postado com atraso simulado. Prioridade: contactar RH-4821 antes das 16:00.",
};

export function AiLayer({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [question, setQuestion] = useState("Posso escalar ads?");
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[92vw] border-white/[0.08] bg-[#0f0f12] p-0 sm:max-w-[430px]">
        <SheetHeader className="border-b border-white/[0.07] p-5 pr-12">
          <div className="mb-2 flex items-center gap-2"><div className="flex size-8 items-center justify-center rounded-lg border border-[#F5C542]/20 bg-[#F5C542]/10 text-[#FFD76A]"><Bot className="size-4" /></div><StatusBadge tone="accent">Mock intelligence</StatusBadge></div>
          <SheetTitle className="text-base text-white">ConvergeLABS AI Layer</SheetTitle>
          <SheetDescription className="text-[11px]">Respostas heurísticas sobre dados fictícios. Nenhuma IA ou ação real está ligada.</SheetDescription>
        </SheetHeader>
        <ScrollArea className="flex-1 px-5">
          <div className="py-5">
            <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-zinc-600">Perguntas sugeridas</p>
            <div className="grid gap-1.5">
              {Object.keys(answers).map((item) => <button key={item} onClick={() => setQuestion(item)} className={`rounded-lg border px-3 py-2.5 text-left text-[11px] transition ${question === item ? "border-[#F5C542]/25 bg-[#F5C542]/8 text-[#FFD76A]" : "border-white/[0.07] bg-white/[0.02] text-zinc-400 hover:bg-white/[0.04]"}`}>{item}</button>)}
            </div>
            <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#151519] p-4">
              <div className="mb-3 flex items-center gap-2 text-[10px] font-medium text-[#FFD76A]"><Sparkles className="size-3.5" />Resposta simulada</div>
              <p className="text-[12px] leading-6 text-zinc-300">{answers[question]}</p>
              <div className="mt-4 border-t border-white/[0.06] pt-3 text-[9px] text-zinc-600">Base: mock-data.ts · Confiança heurística 82% · Sem execução</div>
            </div>
          </div>
        </ScrollArea>
        <div className="border-t border-white/[0.07] p-4">
          <Button className="h-9 w-full bg-[#F5C542] text-[#0a0a0c] hover:bg-[#FFD76A]"><CornerDownLeft />Gerar briefing mockado</Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
