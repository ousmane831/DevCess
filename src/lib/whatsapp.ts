import { SITE, formatPrice } from "@/config/site";
import type { CartItem } from "@/lib/cart";

export type OrderCustomer = {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  comment?: string | undefined;
};

export function buildOrderMessage(customer: OrderCustomer, items: CartItem[], total: number) {
  const lines = [
    `*Nouvelle commande ${SITE.name}*`,
    "",
    "*Client*",
    `Nom : ${customer.fullName}`,
    `Téléphone : ${customer.phone}`,
    `Adresse : ${customer.address}`,
    `Ville : ${customer.city}`,
  ];

  if (customer.comment?.trim()) {
    lines.push(`Commentaire : ${customer.comment.trim()}`);
  }

  lines.push("", "*Produits*");
  items.forEach((item, index) => {
    lines.push(
      `${index + 1}. ${item.name} — ${item.quantity} x ${formatPrice(item.price)} = ${formatPrice(
        item.price * item.quantity,
      )}`,
    );
  });

  lines.push("", `*Total : ${formatPrice(total)}*`);
  return lines.join("\n");
}

export function whatsappUrl(message: string, phone: string = SITE.whatsappNumber) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
