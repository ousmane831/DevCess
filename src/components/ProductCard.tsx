import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { formatPrice } from "@/config/site";
import type { Product } from "@/data/products";
import { useCart } from "@/lib/cart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="card-lift group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-soft animate-fade-in">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          width={800}
          height={800}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge
          className={
            product.available
              ? "absolute left-3 top-3 bg-success text-success-foreground hover:bg-success"
              : "absolute left-3 top-3 bg-destructive text-destructive-foreground hover:bg-destructive"
          }
        >
          {product.available ? "Disponible" : "Indisponible"}
        </Badge>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {product.category}
        </span>
        <h3 className="text-base font-semibold text-foreground">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        <p className="mt-2 text-lg font-bold text-primary">{formatPrice(product.price)}</p>

        <Button
          className="mt-3 w-full"
          disabled={!product.available}
          onClick={() => {
            addItem(product);
            toast.success("Ajouté au panier", { description: product.name });
          }}
        >
          <ShoppingCart className="size-4" />
          {product.available ? "Ajouter au panier" : "Indisponible"}
        </Button>
      </div>
    </article>
  );
}
