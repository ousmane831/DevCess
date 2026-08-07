import earbuds from "@/assets/product-earbuds.jpg";
import watch from "@/assets/product-watch.jpg";
import backpack from "@/assets/product-backpack.jpg";
import speaker from "@/assets/product-speaker.jpg";
import charger from "@/assets/product-charger.jpg";
import sunglasses from "@/assets/product-sunglasses.jpg";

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
    category: "Audio",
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
    category: "Bagagerie",
  },
  {
    id: "enceinte-bluetooth",
    name: "Enceinte Bluetooth Boost",
    price: 30000,
    description: "Basses puissantes, étanche IPX7 et 12h de lecture continue.",
    image: speaker,
    available: false,
    category: "Audio",
  },
  {
    id: "batterie-externe",
    name: "Batterie externe 20 000 mAh",
    price: 15000,
    description: "Charge rapide 22.5W, double sortie USB-C pour tous vos appareils.",
    image: charger,
    available: true,
    category: "Énergie",
  },
  {
    id: "lunettes-soleil",
    name: "Lunettes de soleil Urban",
    price: 12000,
    description: "Verres polarisés anti-UV et monture légère en acétate.",
    image: sunglasses,
    available: false,
    category: "Mode",
  },
];
