import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/data/products";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/produits")({
  head: () => ({
    meta: [
      { title: "Nos produits — Devcess" },
      {
        name: "description",
        content:
          "Parcourez le catalogue Devcess : électronique, accessoires et bagagerie. Filtrez par disponibilité et commandez sur WhatsApp.",
      },
      { property: "og:title", content: "Nos produits — Devcess" },
      {
        property: "og:description",
        content: "Parcourez le catalogue Devcess et commandez sur WhatsApp.",
      },
      { property: "og:url", content: "/produits" },
    ],
    links: [{ rel: "canonical", href: "/produits" }],
  }),
  component: ProductsPage,
});

const FILTERS = [
  { key: "all", label: "Tous" },
  { key: "available", label: "Disponible" },
  { key: "unavailable", label: "Indisponible" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

function ProductsPage() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [query, setQuery] = useState("");

  const products = useMemo(() => {
    const term = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchFilter =
        filter === "all" ||
        (filter === "available" && product.available) ||
        (filter === "unavailable" && !product.available);
      const matchQuery =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term);
      return matchFilter && matchQuery;
    });
  }, [filter, query]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <header className="text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Nos produits
        </h1>
        <p className="mt-3 text-muted-foreground">
          Trouvez l'article qu'il vous faut et ajoutez-le à votre panier.
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <Button
              key={item.key}
              variant={filter === item.key ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(item.key)}
            >
              {item.label}
            </Button>
          ))}
        </div>

        <div className="relative sm:w-72">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            maxLength={60}
            placeholder="Rechercher un produit…"
            aria-label="Rechercher un produit"
            className="pl-9"
          />
        </div>
      </div>

      {products.length === 0 ? (
        <p className="mt-16 text-center text-muted-foreground">
          Aucun produit ne correspond à votre recherche.
        </p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
