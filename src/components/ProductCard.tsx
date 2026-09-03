import { Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CategoryIcon } from "@/components/icons/CategoryIcon";
import { WhatsAppGlyph } from "@/components/icons/BrandIcons";
import { formatBRL, buildWhatsAppLink, STORE_WHATSAPP } from "@/lib/utils";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const waLink = buildWhatsAppLink(
    STORE_WHATSAPP,
    `Olá! Tenho interesse no produto "${product.name}" (${formatBRL(product.price)}) que vi no catálogo online.`
  );

  return (
    <div className="group flex flex-col overflow-hidden rounded-md border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_12px_40px_-8px_rgba(200,16,46,0.25)]">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-steel to-background">
        <div className="absolute inset-0 bg-grid-lines bg-[length:28px_28px] opacity-30" />
        {product.badge && (
          <Badge variant="solid" className="absolute left-3 top-3 z-10">
            {product.badge}
          </Badge>
        )}
        <Badge variant="outline" className="absolute right-3 top-3 z-10 bg-background/60">
          {product.line}
        </Badge>
        <CategoryIcon
          icon={product.icon}
          strokeWidth={1.25}
          className="h-16 w-16 text-primary/80 transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-base font-semibold uppercase leading-snug tracking-tight sm:text-lg">
          {product.name}
        </h3>
        <ul className="mt-3 space-y-1.5">
          {product.specs.slice(0, 2).map((spec) => (
            <li key={spec} className="flex items-start gap-2 text-xs text-muted-foreground sm:text-[13px]">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
              <span className="leading-snug">{spec}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex-1" />

        <div className="mb-4">
          {product.oldPrice && (
            <p className="text-xs text-muted-foreground line-through">{formatBRL(product.oldPrice)}</p>
          )}
          <p className="font-display text-2xl font-semibold text-foreground">{formatBRL(product.price)}</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                Ver detalhes
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <div className="mb-2 flex items-center gap-2">
                  <Badge variant="outline">{product.line}</Badge>
                  {product.badge && <Badge variant="solid">{product.badge}</Badge>}
                </div>
                <DialogTitle>{product.name}</DialogTitle>
                <DialogDescription>Ficha técnica e condições de compra</DialogDescription>
              </DialogHeader>

              <div className="flex aspect-[16/9] items-center justify-center rounded-sm border border-border bg-gradient-to-br from-steel to-background">
                <CategoryIcon icon={product.icon} strokeWidth={1} className="h-20 w-20 text-primary/80" />
              </div>

              <ul className="space-y-2">
                {product.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2 text-sm text-foreground/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {spec}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between border-t border-border pt-4">
                <div>
                  {product.oldPrice && (
                    <p className="text-xs text-muted-foreground line-through">{formatBRL(product.oldPrice)}</p>
                  )}
                  <p className="font-display text-2xl font-semibold">{formatBRL(product.price)}</p>
                </div>
                <a href={waLink} target="_blank" rel="noreferrer">
                  <Button variant="whatsapp">
                    <WhatsAppGlyph className="h-4 w-4" />
                    Comprar
                  </Button>
                </a>
              </div>
            </DialogContent>
          </Dialog>

          <a href={waLink} target="_blank" rel="noreferrer">
            <Button variant="whatsapp" size="sm" className="w-full">
              <WhatsAppGlyph className="h-4 w-4" />
              Comprar
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
