import { ShieldCheck, Award, Headset, Truck } from "lucide-react";
import { LogoMark } from "@/components/icons/BrandIcons";

const DIFERENCIAIS = [
  {
    icon: ShieldCheck,
    title: "Produtos originais",
    desc: "Tudo com nota fiscal e garantia oficial Milwaukee, direto de revenda autorizada.",
  },
  {
    icon: Award,
    title: "Curadoria especializada",
    desc: "Selecionamos as linhas M12 e M18 FUEL mais usadas por profissionais no dia a dia.",
  },
  {
    icon: Headset,
    title: "Atendimento consultivo",
    desc: "Te ajudamos a montar o kit certo pro seu trabalho, sem enrolação.",
  },
  {
    icon: Truck,
    title: "Envio para todo o Brasil",
    desc: "Compra fechada no WhatsApp, com o mesmo cuidado de sempre.",
  },
];

export function AboutSection() {
  return (
    <section id="sobre" className="border-t border-white/10 py-20 sm:py-28">
      <div className="container grid gap-16 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Sobre a Meridional</p>
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            Revenda autorizada Milwaukee, com atendimento de quem entende de ferramenta
          </h2>
          <p className="mt-5 text-muted-foreground">
            A direção certa transforma qualquer trajetória — é esse o compromisso da Meridional Ferramentas
            com quem depende de equipamento de verdade pra trabalhar. Como revenda autorizada Milwaukee no
            Brasil, entregamos produtos originais, suporte consultivo e um catálogo sempre atualizado com as
            ferramentas que fazem a diferença na obra, na oficina ou no dia a dia profissional.
          </p>
          <div className="relative mt-10 hidden overflow-hidden rounded-md border border-white/10 bg-card p-8 sm:block">
            <LogoMark className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 opacity-[0.08]" />
            <p className="font-display text-xl uppercase tracking-tight text-foreground">
              "A direção certa transforma <span className="text-primary">qualquer trajetória</span>."
            </p>
          </div>
        </div>

        <div id="diferenciais" className="grid gap-5 sm:grid-cols-2">
          {DIFERENCIAIS.map((item) => (
            <div
              key={item.title}
              className="rounded-md border border-white/10 bg-card p-6 transition-colors hover:border-primary/40"
            >
              <item.icon className="h-8 w-8 text-primary" />
              <h3 className="mt-4 font-display text-base font-semibold uppercase tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
