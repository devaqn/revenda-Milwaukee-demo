# Meridional Ferramentas — Catálogo Online (Demo)

Site catálogo para revenda autorizada Milwaukee, feito para substituir o
"rolar o feed do Instagram" por uma página com fotos, especificação e preço
de cada produto, com fechamento de pedido direto no WhatsApp.

> **Este é um projeto de demonstração para venda.** Os 19 produtos, preços,
> ícones e specs em [`src/data/products.ts`](src/data/products.ts) são
> **ilustrativos** (só o Kit FUEL M12 3x1 usa o preço real visto no
> Instagram da Meridional). O logo é um redesenho próprio (estrela de
> bússola, remetendo a "Meridional"), não uma cópia do arquivo original —
> e as fotos de produto foram trocadas por ícones/placeholders de propósito,
> porque eu não tinha os direitos sobre as fotos reais do Instagram/Milwaukee
> pra colocar num repositório. Antes de mostrar pro cliente fechar, troque:
> 1. As fotos reais dos produtos (ver `ProductCard.tsx` e `CategoryIcon.tsx`);
> 2. Preços e specs pela lista real que a Meridional te passar;
> 3. Confirme o número de WhatsApp em `src/lib/utils.ts` (usei o que está
>    público na bio do Instagram: `55 51 99315-1948`).

## Stack

- **Vite + React 18 + TypeScript** (strict)
- **Tailwind CSS** com tokens de tema custom (preto quase puro + vermelho
  Milwaukee `#C8102E`) em [`tailwind.config.ts`](tailwind.config.ts)
- Componentes no padrão **shadcn/ui sobre Radix** (`Button`, `Badge`,
  `Dialog`) em `src/components/ui`
- `class-variance-authority` + `clsx`/`tailwind-merge` (`cn`) pras variantes
- `lucide-react` pros ícones de categoria e UI
- `sonner` (Toaster já montado no `App.tsx`, pronto pra usar)
- `GSAP` para as animações de entrada do Hero (fade/slide + leve rotação do
  brasão no fundo)

## Rodando localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

```bash
npm run build    # typecheck + build de produção em dist/
npm run preview  # serve o build de produção localmente
```

## Estrutura

```
src/
  data/products.ts        <- catálogo (categorias + produtos). Editar só aqui.
  components/
    ui/                    <- Button, Badge, Dialog (base shadcn/Radix)
    icons/                 <- LogoMark, WhatsAppGlyph, CategoryIcon
    Header.tsx             <- nav fixa + CTA WhatsApp + menu mobile
    Hero.tsx               <- headline com a tagline real da Meridional
    TrustBar.tsx           <- selos de confiança
    CatalogSection.tsx     <- busca + filtro de categoria + grid
    ProductCard.tsx        <- card + modal de detalhes (Dialog)
    AboutSection.tsx       <- sobre + diferenciais
    CtaSection.tsx         <- chamada final pro WhatsApp
    Footer.tsx
    WhatsAppButton.tsx     <- botão flutuante
  lib/utils.ts             <- cn(), formatBRL(), link do WhatsApp, telefone
```

Cada produto no catálogo já monta automaticamente um link
`wa.me/55...?text=...` com o nome e preço do produto na mensagem — é a parte
que resolve o pedido do cliente ("facilitaria bastante pra quem pesquisa
antes de fechar uma compra de ticket mais alto").

## Deploy

Mesmo fluxo que os outros projetos: `npm run build` gera a pasta `dist/`,
que dá pra publicar direto no **Netlify** ou **Vercel** (build command
`npm run build`, publish directory `dist`). Sem backend, sem variável de
ambiente — é só um site estático.

## Ideias de próximo passo (se o cliente fechar)

- Trocar `products.ts` por uma fonte editável sem código (planilha do Google
  Sheets como "banco", ou um CMS bem simples) pra Meridional atualizar preço
  e estoque sozinha — isso é o que justifica cobrar a mais em cima da versão
  estática.
- Botão de WhatsApp com mensagens diferentes por categoria/campanha pra
  medir de onde vem mais gente.
- Analytics simples (Plausible/GA4) pra mostrar pra eles quanto tráfego o
  catálogo puxa fora do Instagram.
