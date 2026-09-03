import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoMark, WhatsAppGlyph } from "@/components/icons/BrandIcons";
import { buildWhatsAppLink, STORE_WHATSAPP } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#catalogo", label: "Catálogo" },
  { href: "#sobre", label: "Sobre" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const waLink = buildWhatsAppLink(STORE_WHATSAPP, "Olá! Vim pelo site e gostaria de mais informações.");

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-background/85 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between sm:h-20">
        <a href="#top" className="flex items-center gap-3">
          <LogoMark className="h-9 w-9 sm:h-11 sm:w-11" />
          <div className="leading-tight">
            <p className="font-display text-base font-semibold uppercase tracking-wide sm:text-lg">
              Meridional <span className="text-primary">Ferramentas</span>
            </p>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground sm:text-[11px]">
              Revenda Autorizada Milwaukee
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium uppercase tracking-wide text-foreground/80 transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a href={waLink} target="_blank" rel="noreferrer">
            <Button variant="whatsapp" size="sm">
              <WhatsAppGlyph className="h-4 w-4" />
              Falar no WhatsApp
            </Button>
          </a>
        </div>

        <button
          className="grid h-10 w-10 place-items-center text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-background px-5 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-sm px-2 py-3 text-sm font-medium uppercase tracking-wide text-foreground/85 hover:bg-white/5 hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a href={waLink} target="_blank" rel="noreferrer" className="mt-3 block">
            <Button variant="whatsapp" className="w-full">
              <WhatsAppGlyph className="h-4 w-4" />
              Falar no WhatsApp
            </Button>
          </a>
        </div>
      )}
    </header>
  );
}
