import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { categories, products, type CategoryId } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { cn } from "@/lib/utils";

export function CatalogSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === "all" || p.category === activeCategory;
      const matchesQuery = p.name.toLowerCase().includes(query.trim().toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <section id="catalogo" className="py-20 sm:py-28">
      <div className="container">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Catálogo</p>
          <h2 className="text-3xl font-bold sm:text-4xl">Encontre a ferramenta certa</h2>
          <p className="mt-3 text-muted-foreground">
            {products.length} produtos das linhas M12 e M18 FUEL. Filtre por categoria ou busque pelo nome.
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveCategory("all")}
              className={cn(
                "rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors",
                activeCategory === "all"
                  ? "border-primary bg-primary text-white"
                  : "border-white/15 text-foreground/70 hover:border-primary/50 hover:text-primary"
              )}
            >
              Todos
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors",
                  activeCategory === cat.id
                    ? "border-primary bg-primary text-white"
                    : "border-white/15 text-foreground/70 hover:border-primary/50 hover:text-primary"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar produto..."
              className="h-11 w-full rounded-sm border border-white/15 bg-card pl-10 pr-4 text-sm text-foreground outline-none transition-colors focus:border-primary"
            />
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-md border border-dashed border-white/15 py-16 text-center text-muted-foreground">
            Nenhum produto encontrado. Tente outro termo de busca.
          </div>
        )}
      </div>
    </section>
  );
}
