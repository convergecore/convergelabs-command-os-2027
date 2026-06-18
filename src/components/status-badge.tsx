import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Tone } from "@/lib/types";

const toneClasses: Record<Tone, string> = {
  success: "border-emerald-400/20 bg-emerald-400/8 text-emerald-300",
  warning: "border-amber-400/20 bg-amber-400/8 text-amber-300",
  danger: "border-red-400/20 bg-red-400/8 text-red-300",
  info: "border-sky-400/20 bg-sky-400/8 text-sky-300",
  neutral: "border-white/10 bg-white/4 text-zinc-400",
  accent: "border-[#F5C542]/25 bg-[#F5C542]/10 text-[#FFD76A]",
};

export function StatusBadge({ children, tone = "neutral", dot = true, className }: { children: React.ReactNode; tone?: Tone; dot?: boolean; className?: string }) {
  return (
    <Badge variant="outline" className={cn("h-5 gap-1.5 rounded-full px-2 text-[10px] font-semibold tracking-wide", toneClasses[tone], className)}>
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {children}
    </Badge>
  );
}
