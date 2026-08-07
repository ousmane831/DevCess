import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { formatPrice } from "@/config/site";
import { useCart } from "@/lib/cart";
import { buildOrderMessage, whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  fullName: z.string().trim().min(2, "Veuillez saisir votre nom complet.").max(100),
  phone: z
    .string()
    .trim()
    .min(6, "Numéro de téléphone invalide.")
    .max(20, "Numéro de téléphone trop long.")
    .regex(/^[0-9+\s().-]+$/, "Numéro de téléphone invalide."),
  address: z.string().trim().min(4, "Veuillez saisir votre adresse de livraison.").max(200),
  city: z.string().trim().min(2, "Veuillez saisir votre ville.").max(80),
  comment: z.string().trim().max(500, "Commentaire trop long.").optional(),
});

type FormValues = z.infer<typeof schema>;
type Errors = Partial<Record<keyof FormValues, string>>;

const EMPTY: FormValues = { fullName: "", phone: "", address: "", city: "", comment: "" };

export function CheckoutDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { items, total, clear } = useCart();
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});

  const update = (key: keyof FormValues) => (value: string) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = schema.safeParse(values);

    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormValues;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    if (items.length === 0) {
      toast.error("Votre panier est vide.");
      return;
    }

    setErrors({});
    const message = buildOrderMessage(parsed.data, items, total);
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    toast.success("Commande envoyée sur WhatsApp !");
    clear();
    setValues(EMPTY);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Finaliser la commande</DialogTitle>
          <DialogDescription>
            Renseignez vos informations, nous ouvrirons WhatsApp avec votre commande prête à
            envoyer.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="fullName">Nom complet</Label>
            <Input
              id="fullName"
              value={values.fullName}
              maxLength={100}
              onChange={(e) => update("fullName")(e.target.value)}
              placeholder="Ex : Awa Koffi"
            />
            {errors.fullName && <p className="text-xs text-destructive">{errors.fullName}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Numéro de téléphone</Label>
            <Input
              id="phone"
              type="tel"
              value={values.phone}
              maxLength={20}
              onChange={(e) => update("phone")(e.target.value)}
              placeholder="Ex : +229 01 23 45 67"
            />
            {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Adresse de livraison</Label>
            <Input
              id="address"
              value={values.address}
              maxLength={200}
              onChange={(e) => update("address")(e.target.value)}
              placeholder="Quartier, rue, repère…"
            />
            {errors.address && <p className="text-xs text-destructive">{errors.address}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="city">Ville</Label>
            <Input
              id="city"
              value={values.city}
              maxLength={80}
              onChange={(e) => update("city")(e.target.value)}
              placeholder="Ex : Cotonou"
            />
            {errors.city && <p className="text-xs text-destructive">{errors.city}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="comment">Commentaire (optionnel)</Label>
            <Textarea
              id="comment"
              value={values.comment}
              maxLength={500}
              rows={3}
              onChange={(e) => update("comment")(e.target.value)}
              placeholder="Précisions sur la livraison…"
            />
            {errors.comment && <p className="text-xs text-destructive">{errors.comment}</p>}
          </div>

          <div className="flex items-center justify-between rounded-lg bg-secondary px-4 py-3 text-sm font-semibold">
            <span>Total de la commande</span>
            <span className="text-primary">{formatPrice(total)}</span>
          </div>

          <Button
            type="submit"
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Envoyer sur WhatsApp
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
