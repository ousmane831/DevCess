import { Minus, Plus, ShoppingBag, ShoppingCart, Trash2 } from "lucide-react";
import { useState } from "react";
import { CheckoutDialog } from "@/components/CheckoutDialog";
import { formatPrice } from "@/config/site";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function CartSheet() {
  const { items, count, total, removeItem, setQuantity } = useCart();
  const [open, setOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="relative" aria-label="Ouvrir le panier">
            <ShoppingCart className="size-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex size-5 animate-scale-in items-center justify-center rounded-full bg-accent text-[11px] font-bold text-accent-foreground">
                {count}
              </span>
            )}
          </Button>
        </SheetTrigger>

        <SheetContent side="right" className="flex w-full flex-col sm:max-w-md">
          <SheetHeader>
            <SheetTitle>Mon panier</SheetTitle>
            <SheetDescription>
              {count > 0
                ? `${count} article${count > 1 ? "s" : ""} dans votre panier.`
                : "Votre panier est vide pour le moment."}
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto px-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-muted-foreground">
                <ShoppingBag className="size-10" />
                <p className="text-sm">Ajoutez des produits pour commencer votre commande.</p>
              </div>
            ) : (
              <ul className="space-y-4 pb-4">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex animate-fade-in gap-3 rounded-lg border border-border bg-card p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      width={80}
                      height={80}
                      loading="lazy"
                      className="size-20 shrink-0 rounded-md object-cover"
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="truncate text-sm font-medium">{item.name}</p>
                      <p className="text-sm text-primary">{formatPrice(item.price)}</p>
                      <div className="mt-auto flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="size-7"
                          aria-label="Diminuer la quantité"
                          onClick={() => setQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="size-3.5" />
                        </Button>
                        <span className="w-6 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="size-7"
                          aria-label="Augmenter la quantité"
                          onClick={() => setQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="size-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="ml-auto size-7 text-destructive"
                          aria-label="Supprimer le produit"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-border p-4">
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Sous-total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <Separator className="my-3" />
              <div className="flex justify-between text-base font-bold">
                <span>Total</span>
                <span className="text-primary">{formatPrice(total)}</span>
              </div>
              <Button
                className="mt-4 w-full bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => {
                  setOpen(false);
                  setCheckoutOpen(true);
                }}
              >
                Commander sur WhatsApp
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <CheckoutDialog open={checkoutOpen} onOpenChange={setCheckoutOpen} />
    </>
  );
}
