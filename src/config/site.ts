// Central configuration — modifiez ces valeurs pour personnaliser la boutique.
export const SITE = {
  name: "Devcess",
  tagline: "Découvrez nos meilleurs produits au meilleur prix.",
  // Numéro WhatsApp au format international, sans "+" ni espaces.
  whatsappNumber: "22900000000",
  email: "contact@devcess.com",
  address: "Cotonou, Bénin",
  currency: "FCFA",
  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
  },
} as const;

export function formatPrice(value: number) {
  return `${new Intl.NumberFormat("fr-FR").format(value)} ${SITE.currency}`;
}
