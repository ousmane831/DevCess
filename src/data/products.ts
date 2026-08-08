import earbuds from "@/assets/product-earbuds.jpg";
import watch from "@/assets/product-watch.jpg";
import backpack from "@/assets/product-backpack.jpg";
import speaker from "@/assets/product-speaker.jpg";
import charger from "@/assets/product-charger.jpg";
import sunglasses from "@/assets/product-sunglasses.jpg";
import parfumAmbre from "@/assets/product-parfum-ambre.jpg";
import parfumBleu from "@/assets/product-parfum-bleu.jpg";

export type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  available: boolean;
  category: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "ecouteurs-pro",
    name: "Écouteurs sans fil Pro",
    price: 25000,
    description: "Son immersif, réduction de bruit et 24h d'autonomie avec le boîtier.",
    image: earbuds,
    available: true,
    category: "Accessoires",
  },
  {
    id: "montre-connectee",
    name: "Montre connectée Sport",
    price: 42000,
    description: "Suivi santé, notifications et écran AMOLED résistant à l'eau.",
    image: watch,
    available: true,
    category: "Accessoires",
  },
  {
    id: "sac-a-dos",
    name: "Sac à dos Business",
    price: 18500,
    description: "Compartiment ordinateur 15\", tissu déperlant et port USB.",
    image: backpack,
    available: true,
    category: "Accessoires",
  },
  {
    id: "enceinte-bluetooth",
    name: "Enceinte Bluetooth Boost",
    price: 30000,
    description: "Basses puissantes, étanche IPX7 et 12h de lecture continue.",
    image: speaker,
    available: false,
    category: "Accessoires",
  },
  {
    id: "batterie-externe",
    name: "Batterie externe 20 000 mAh",
    price: 15000,
    description: "Charge rapide 22.5W, double sortie USB-C pour tous vos appareils.",
    image: charger,
    available: true,
    category: "Accessoires",
  },
  {
    id: "lunettes-soleil",
    name: "Lunettes de soleil Urban",
    price: 12000,
    description: "Verres polarisés anti-UV et monture légère en acétate.",
    image: sunglasses,
    available: false,
    category: "Accessoires",
  },
  {
    id: "parfum-ambre",
    name: "Parfum Ambre Précieux",
    price: 35000,
    description: "Eau de parfum boisée et ambrée, tenue longue durée de 12h.",
    image: parfumAmbre,
    available: true,
    category: "Parfums",
  },
  {
    id: "parfum-bleu",
    name: "Parfum Bleu Intense",
    price: 28000,
    description: "Fragrance fraîche et élégante aux notes marines et agrumes.",
    image: parfumBleu,
    available: true,
    category: "Parfums",
  },
];
