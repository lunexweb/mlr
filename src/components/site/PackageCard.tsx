import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export interface PackageTier {
  download: string;
  upload?: string;
  extra?: string;
  price: string;
}

interface Props {
  name: string;
  tagline: string;
  tiers: PackageTier[];
  highlight?: boolean;
  extraLabel?: string;
  accent?: "purple" | "orange" | "teal";
}

export function PackageCard({ name, tagline, tiers, highlight, extraLabel = "Upload", accent = "purple" }: Props) {
  const ring =
    accent === "orange" ? "ring-secondary/40" : accent === "teal" ? "ring-teal/40" : "ring-primary/40";
  const dot =
    accent === "orange" ? "bg-secondary" : accent === "teal" ? "bg-teal" : "bg-primary";

  return (
    <div
      className={cn(
        "group relative flex flex-col rounded-3xl border border-border/60 bg-surface/60 p-6 shadow-card backdrop-blur transition-all hover:-translate-y-1 hover:border-border",
        highlight && `ring-2 ${ring}`,
      )}
    >
      {highlight && (
        <div className="absolute -top-3 left-6 rounded-full bg-gradient-cta px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white shadow-glow">
          Most popular
        </div>
      )}
      <div className="flex items-center gap-2">
        <span className={cn("h-2 w-2 rounded-full", dot)} />
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Uncapped</span>
      </div>
      <h3 className="mt-2 font-display text-3xl font-bold">{name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{tagline}</p>

      <div className="mt-6 hidden sm:grid grid-cols-[1fr_1fr_auto] gap-x-3 text-[10px] uppercase tracking-wider text-muted-foreground">
        <span>Download</span>
        <span>{extraLabel}</span>
        <span className="text-right">Price</span>
      </div>
      <div className="mt-2 divide-y divide-border/60 rounded-2xl border border-border/60 overflow-hidden">
        {tiers.map((t, i) => (
          <div key={i} className="sm:grid sm:grid-cols-[1fr_1fr_auto] items-center gap-x-3 px-4 py-3 text-sm bg-background/40 hover:bg-white/[0.03]">
            <div className="font-semibold">{t.download}</div>
            <div className="text-muted-foreground">{t.upload ?? t.extra}</div>
            <div className="text-right font-display font-bold text-base">{t.price}</div>
          </div>
        ))}
      </div>

      <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
        <li className="flex items-center gap-2"><Check className="h-4 w-4 text-teal" /> Unlimited data</li>
        <li className="flex items-center gap-2"><Check className="h-4 w-4 text-teal" /> 24/7 monitoring</li>
        <li className="flex items-center gap-2"><Check className="h-4 w-4 text-teal" /> Free installation*</li>
      </ul>

      <Button variant={accent === "orange" ? "orange" : "purple"} className="mt-6 h-11">Choose {name}</Button>
    </div>
  );
}
