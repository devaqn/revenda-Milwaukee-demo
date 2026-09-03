import { Instagram } from "lucide-react";
import { LogoMark, WhatsAppGlyph } from "@/components/icons/BrandIcons";
import { buildWhatsAppLink, STORE_WHATSAPP, STORE_INSTAGRAM } from "@/lib/utils";
import { categories } from "@/data/products";

export function Footer() {
  const waLink = buildWhatsAppLink(STORE_WHATSAPP, "Olá! Vim pelo site da Meridional Ferramentas.");

  return (
    <footer id="contato" className="border-t border-white/10 bg-card/30 pt-16">
      <div className="container grid gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="h-10 w-10" />
            <span className="font-display text-lg font-semibold uppercase tracking-wide">Meridional</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Revenda autorizada Milwaukee. A direção certa transforma qualquer trajetória.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/60">
            Categorias
          </h4>
          <ul className="space-y-2.5">
            {categories.slice(0, 5).map((cat) => (
              <li key={cat.id}>
                <a href="#catalogo" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                  {cat.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/60">
            Institucional
          </h4>
          <ul className="space-y-2.5">
            <li>
              <a href="#sobre" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Sobre a Meridional
              </a>
            </li>
            <li>
              <a href="#diferenciais" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Diferenciais
              </a>
            </li>
            <li>
              <a href="#catalogo" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Catálogo completo
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/60">Contato</h4>
          <ul className="space-y-3">
            <li>
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <WhatsAppGlyph className="h-4 w-4" />
                (51) 99315-1948
              </a>
            </li>
            <li>
              <a
                href={STORE_INSTAGRAM}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Instagram className="h-4 w-4" />
                @meridional.ferramentas
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="container flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Meridional Ferramentas — Revenda Autorizada Milwaukee. Catálogo,
            imagens e preços meramente ilustrativos nesta demonstração.
          </p>
          <p className="text-xs text-muted-foreground">
            Site desenvolvido por{" "}
            <a
              href="https://portfoliodevaqn.netlify.app"
              target="_blank"
              rel="noreferrer"
              className="text-foreground/80 hover:text-primary"
            >
              devaqn
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
