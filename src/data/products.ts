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
    id: "interdit",
    name: "Interdit",
    price: 10000,
    description: "Une fragrance élégante et envoûtante au sillage irrésistible.",
    image: "/Interdit.PNG",
    available: true,
    category: "Parfums",
  },
  {
    id: "scandale",
    name: "Scandale",
    price: 7000,
    description: "Une fragrance audacieuse et mystérieuse qui révèle une personnalité pleine de caractère.",
    image: "/Scandale.PNG",
    available: true,
    category: "Parfums",
  },
  {
    id: "poli carbone",
    name: "Montre Poli carbone",
    price: 5000,
    description: "Un design moderne et élégant, conçu pour apporter une touche de style à chaque tenue.",
    image: "/poly carbone.jpeg",
    available: true,
    category: "Accessoires",
  },
  {
    id: "my way",
    name: "My way",
    price: 10000,
    description: "Une fragrance délicate et lumineuse, parfaite pour exprimer élégance et féminité.",
    image: "/My way.PNG" ,
    available: true,
    category: "Parfums",
  },
  {
    id: "dior sauvage",
    name: "Dior sauvage",
    price: 7000,
    description: "Une fragrance fraîche et intense, au caractère puissant et audacieux.",
    image: "/Dior sauvage.PNG",
    available: true,
    category: "Parfums",
  },
  {
    id: "machemalo",
    name: "Machemalo",
    price: 10000,
    description: "Une fragrance douce et gourmande, aux notes délicates qui éveillent les sens.",
    image: "/Machemalo.PNG",
    available: true,
    category: "Parfums",
  },
  {
    id: "poussiére d'or ",
    name: "Poussiére d'or ",
    price: 7000,
    description: "Une fragrance précieuse et envoûtante, aux notes élégantes qui laissent un sillage raffiné.",
    image: "/poussiére d'or.PNG",
    available: true,
    category: "Parfums",
  },
  {
    id: "soleil blanc",
    name: "Soleil blanc",
    price: 7000,
    description: "Une fragrance solaire et chaleureuse, aux notes douces qui évoquent une escapade sous le soleil.",
    image: "/Soleil blanc.PNG",
    available: true,
    category: "Parfums",
  },
];
