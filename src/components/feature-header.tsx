import { ChevronRight } from "lucide-react";

export function FeatureHeader({ eyebrow, title, description, actions }: { eyebrow: string; title: string; description: string; actions?: React.ReactNode }) {
  return (
    <div className="feature-header">
      <div className="min-w-0">
        <div className="mb-2 flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-zinc-600"><span>RealHype</span><ChevronRight className="size-3" /><span className="text-[#F5C542]">{eyebrow}</span></div>
        <h2 className="text-xl font-semibold tracking-[-0.03em] text-white sm:text-2xl">{title}</h2>
        <p className="mt-1 max-w-2xl text-[11px] leading-5 text-zinc-500">{description}</p>
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}
