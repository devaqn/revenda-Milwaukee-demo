import { WhatsAppGlyph } from "@/components/icons/BrandIcons";
import { buildWhatsAppLink, STORE_WHATSAPP } from "@/lib/utils";

export function WhatsAppButton() {
  const waLink = buildWhatsAppLink(STORE_WHATSAPP, "Olá! Vim pelo site da Meridional Ferramentas.");

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-black shadow-[0_4px_20px_rgba(37,211,102,0.5)] transition-transform hover:scale-105"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-40" />
      <WhatsAppGlyph className="relative h-7 w-7" />
    </a>
  );
}
