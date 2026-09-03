import { ShieldCheck, Truck, CheckCircle2, Headset } from "lucide-react";

const ITEMS = [
  { icon: ShieldCheck, label: "Revenda Autorizada Milwaukee" },
  { icon: CheckCircle2, label: "Produtos 100% Originais" },
  { icon: Truck, label: "Envio para todo o Brasil" },
  { icon: Headset, label: "Atendimento Especializado" },
];

export function TrustBar() {
  return (
    <div className="border-y border-white/10 bg-card/40">
      <div className="container grid grid-cols-2 gap-6 py-6 sm:grid-cols-4 sm:gap-4">
        {ITEMS.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <item.icon className="h-6 w-6 shrink-0 text-primary" />
            <span className="text-xs font-medium uppercase tracking-wide text-foreground/80 sm:text-[13px]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
