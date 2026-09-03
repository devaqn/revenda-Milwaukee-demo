import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppGlyph, LogoMark } from "@/components/icons/BrandIcons";
import { buildWhatsAppLink, STORE_WHATSAPP } from "@/lib/utils";

export function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const waLink = buildWhatsAppLink(
    STORE_WHATSAPP,
    "Olá! Vi o catálogo online e quero falar com um especialista."
  );

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-el]",
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: 0.1 }
      );
      gsap.to("[data-hero-star]", {
        rotate: 360,
        duration: 100,
        repeat: -1,
        ease: "none",
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-16 sm:pt-20"
    >
      <div className="absolute inset-0 bg-grid-lines bg-[length:44px_44px]" />
      <div className="absolute inset-0 bg-radial-fade" />
      <div
        data-hero-star
        className="pointer-events-none absolute -right-48 -top-48 h-[520px] w-[520px] opacity-[0.06] sm:-right-28"
      >
        <LogoMark className="h-full w-full" />
      </div>

      <div className="container relative py-20">
        <div className="max-w-3xl">
          <div
            data-hero-el
            className="mb-6 inline-flex items-center gap-2 rounded-sm border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary"
          >
            <ShieldCheck className="h-4 w-4" />
            Revenda Autorizada Milwaukee Brasil 🇧🇷
          </div>

          <h1 data-hero-el className="text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
            A direção certa <span className="text-primary">transforma</span> qualquer trajetória
          </h1>

          <p data-hero-el className="mt-6 max-w-xl text-balance text-base text-muted-foreground sm:text-lg">
            Catálogo completo das ferramentas Milwaukee que a Meridional revende: fotos, especificações
            técnicas e preço — tudo em um só lugar, sem precisar rolar o feed do Instagram. Feche seu
            pedido direto no WhatsApp.
          </p>

          <div data-hero-el className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#catalogo">
              <Button size="lg" className="w-full sm:w-auto">
                Ver catálogo completo
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <a href={waLink} target="_blank" rel="noreferrer">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                <WhatsAppGlyph className="h-4 w-4" />
                Falar com um especialista
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
