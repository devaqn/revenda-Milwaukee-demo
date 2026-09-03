export type CategoryId =
  | "combos"
  | "furadeiras"
  | "impacto"
  | "eletricas"
  | "baterias"
  | "iluminacao"
  | "packout";

export interface Category {
  id: CategoryId;
  label: string;
  icon: string;
}

export const categories: Category[] = [
  { id: "combos", label: "Kits Combo", icon: "combo" },
  { id: "furadeiras", label: "Furadeiras & Parafusadeiras", icon: "drill" },
  { id: "impacto", label: "Chaves de Impacto", icon: "impact" },
  { id: "eletricas", label: "Serras & Elétricas", icon: "saw" },
  { id: "baterias", label: "Baterias & Carregadores", icon: "battery" },
  { id: "iluminacao", label: "Iluminação", icon: "light" },
  { id: "packout", label: "Organização PACKOUT", icon: "box" },
];

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  line: "M12" | "M12 FUEL" | "M18" | "M18 FUEL" | "PACKOUT";
  specs: string[];
  price: number;
  oldPrice?: number;
  badge?: string;
  icon: string;
}

export const products: Product[] = [
  {
    id: "kit-fuel-m12-3x1",
    name: "Kit Combo FUEL M12 3x1",
    category: "combos",
    line: "M12 FUEL",
    specs: [
      "Furadeira/Parafusadeira + Parafusadeira de Impacto + Chave de Impacto",
      "Motor Brushless POWERSTATE",
      "Acompanha 2 baterias 4.0Ah + maleta",
    ],
    price: 4399.9,
    oldPrice: 5514.32,
    badge: "Promoção",
    icon: "combo",
  },
  {
    id: "kit-fuel-m18-2x1",
    name: "Kit Combo FUEL M18 2x1",
    category: "combos",
    line: "M18 FUEL",
    specs: [
      "Furadeira de Impacto + Parafusadeira de Impacto",
      "Motor Brushless de alta performance",
      "2 baterias 5.0Ah + carregador rápido",
    ],
    price: 3299.0,
    icon: "combo",
  },
  {
    id: "furadeira-m12-fuel",
    name: "Furadeira/Parafusadeira de Impacto M12 FUEL 1/2\"",
    category: "furadeiras",
    line: "M12 FUEL",
    specs: ["Torque de até 47 Nm", "Compacta, ideal para espaços reduzidos", "2 velocidades"],
    price: 1299.9,
    icon: "drill",
  },
  {
    id: "furadeira-m18-fuel",
    name: "Furadeira de Impacto M18 FUEL 1/2\" Brushless",
    category: "furadeiras",
    line: "M18 FUEL",
    specs: ["Torque de até 135 Nm", "Mandril metálico de alta resistência", "Sistema REDLINK PLUS"],
    price: 1799.0,
    badge: "Mais vendido",
    icon: "drill",
  },
  {
    id: "impacto-m12-fuel",
    name: "Chave de Impacto M12 FUEL 3/8\"",
    category: "impacto",
    line: "M12 FUEL",
    specs: ["Torque máximo de 339 Nm", "Compacta e leve, 1 mão", "4 modos de velocidade"],
    price: 1459.0,
    icon: "impact",
  },
  {
    id: "impacto-m18-fuel-12",
    name: "Chave de Impacto M18 FUEL 1/2\"",
    category: "impacto",
    line: "M18 FUEL",
    specs: ["Torque máximo de 1.300 Nm", "Anel de encaixe rápido", "Modo Auto Shutoff"],
    price: 2199.0,
    icon: "impact",
  },
  {
    id: "impacto-m18-fuel-34",
    name: "Chave de Impacto M18 FUEL 3/4\" High Torque",
    category: "impacto",
    line: "M18 FUEL",
    specs: ["Torque máximo de 1.900 Nm", "Uso profissional pesado", "Estrutura reforçada"],
    price: 3899.0,
    badge: "Profissional",
    icon: "impact",
  },
  {
    id: "serra-tico-tico-m12",
    name: "Serra Tico-Tico M12 FUEL",
    category: "eletricas",
    line: "M12 FUEL",
    specs: ["Corte de até 57mm em madeira", "Base em liga leve", "Troca de lâmina sem ferramentas"],
    price: 1199.0,
    icon: "saw",
  },
  {
    id: "serra-circular-m18",
    name: "Serra Circular M18 FUEL 7-1/4\"",
    category: "eletricas",
    line: "M18 FUEL",
    specs: ["Disco de 184mm", "Corte biselado até 56°", "Freio elétrico instantâneo"],
    price: 2499.0,
    icon: "saw",
  },
  {
    id: "serra-sabre-m18",
    name: "Serra Sabre M18 FUEL",
    category: "eletricas",
    line: "M18 FUEL",
    specs: ["Curso de 28,6mm", "Sistema anti-vibração", "Troca de lâmina sem chave"],
    price: 2199.0,
    icon: "saw",
  },
  {
    id: "esmerilhadeira-m18",
    name: "Esmerilhadeira Angular M18 FUEL 4-1/2\"",
    category: "eletricas",
    line: "M18 FUEL",
    specs: ["Disco de 115mm", "Proteção RAPIDSTOP", "Sem escova (brushless)"],
    price: 1699.0,
    icon: "saw",
  },
  {
    id: "soprador-m18",
    name: "Soprador de Sopro/Aspiração M18 FUEL",
    category: "eletricas",
    line: "M18 FUEL",
    specs: ["Fluxo de ar de até 145 mph", "3 velocidades", "Bocal de longo alcance incluso"],
    price: 1899.0,
    icon: "saw",
  },
  {
    id: "lanterna-m12",
    name: "Lanterna LED M12",
    category: "iluminacao",
    line: "M12",
    specs: ["700 lúmens", "3 modos de intensidade", "Corpo em alumínio resistente a impacto"],
    price: 349.9,
    icon: "light",
  },
  {
    id: "bateria-m12-4ah",
    name: "Bateria M12 CP 4.0Ah",
    category: "baterias",
    line: "M12",
    specs: ["Tecnologia REDLITHIUM", "Indicador de carga integrado", "Compatível com toda linha M12"],
    price: 459.9,
    icon: "battery",
  },
  {
    id: "carregador-multi",
    name: "Carregador Rápido Multi-Voltagem M12/M18",
    category: "baterias",
    line: "M18",
    specs: ["Carrega baterias M12 e M18", "Ciclo rápido de recarga", "Painel de diagnóstico da bateria"],
    price: 389.0,
    icon: "battery",
  },
  {
    id: "bateria-m18-ho12",
    name: "Bateria M18 High Output HD12.0",
    category: "baterias",
    line: "M18 FUEL",
    specs: ["12.0Ah de autonomia estendida", "Mais potência sob carga pesada", "Resfriamento otimizado"],
    price: 1699.0,
    icon: "battery",
  },
  {
    id: "carregador-dual-m18",
    name: "Carregador Rápido M18 Dual Bay",
    category: "baterias",
    line: "M18",
    specs: ["Carrega 2 baterias simultaneamente", "Compatível com toda linha M18", "Indicadores de status por LED"],
    price: 799.0,
    icon: "battery",
  },
  {
    id: "packout-xl",
    name: "Caixa Modular PACKOUT XL",
    category: "packout",
    line: "PACKOUT",
    specs: ["Sistema de encaixe modular", "Suporta até 113kg empilhado", "Trava reforçada resistente a impacto"],
    price: 899.0,
    badge: "Novidade",
    icon: "box",
  },
  {
    id: "packout-compact",
    name: "Organizador PACKOUT Compacto",
    category: "packout",
    line: "PACKOUT",
    specs: ["Ideal para acessórios e brocas", "Compatível com todo o sistema PACKOUT", "Empilhável e travável"],
    price: 449.0,
    icon: "box",
  },
];
