import { useEffect, useState } from "react";
import { WhatsAppGlyph } from "@/components/icons/BrandIcons";
import { buildWhatsAppLink, STORE_WHATSAPP, cn } from "@/lib/utils";

export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const waLink = buildWhatsAppLink(STORE_WHATSAPP, "Olá! Vim pelo site da Meridional Ferramentas.");

  // Só mostra o botão flutuante depois que a Hero (+ trust bar, que fica
  // colada nela) sai da tela. Em telas mais baixas as duas cabem juntas no
  // viewport inicial e o botão fixo acaba em cima do texto da trust bar.
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
      threshold: 0,
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      className={cn(
        "fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-black shadow-[0_4px_20px_rgba(37,211,102,0.5)] transition-all duration-300 ease-out",
        visible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-3 scale-75 opacity-0"
      )}
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-40" />
      <WhatsAppGlyph className="relative h-7 w-7" />
    </a>
  );
}
