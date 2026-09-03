import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppGlyph } from "@/components/icons/BrandIcons";
import { buildWhatsAppLink, STORE_WHATSAPP } from "@/lib/utils";

export function CtaSection() {
  const waLink = buildWhatsAppLink(
    STORE_WHATSAPP,
    "Olá! Não encontrei o que precisava no catálogo. Pode me ajudar?"
  );

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-gradient-to-br from-primary-dark via-[#1a0407] to-background py-16 sm:py-20">
      <div className="absolute inset-0 bg-grid-lines bg-[length:36px_36px] opacity-20" />
      <div className="container relative flex flex-col items-center gap-6 text-center">
        <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Não achou a ferramenta que precisa?</h2>
        <p className="max-w-xl text-muted-foreground">
          Fala direto com a gente no WhatsApp e recebe uma cotação sob medida — inclusive pra kits
          personalizados e compras em maior quantidade.
        </p>
        <a href={waLink} target="_blank" rel="noreferrer">
          <Button variant="whatsapp" size="lg">
            <WhatsAppGlyph className="h-5 w-5" />
            Falar no WhatsApp agora
            <ArrowRight className="h-4 w-4" />
          </Button>
        </a>
      </div>
    </section>
  );
}
