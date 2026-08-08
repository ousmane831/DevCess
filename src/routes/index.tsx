import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/devcess-logo.png";
import heroBanner from "@/assets/hero-banner.jpg";
import { ProductCard } from "@/components/ProductCard";
import { SITE } from "@/config/site";
import { PRODUCTS } from "@/data/products";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Devcess — Boutique en ligne, commande rapide sur WhatsApp" },
      {
        name: "description",
        content:
          "Devcess : découvrez nos meilleurs produits au meilleur prix et commandez en quelques clics directement sur WhatsApp. Livraison rapide et paiement sécurisé.",
      },
      { property: "og:title", content: "Devcess — Boutique en ligne" },
      {
        property: "og:description",
        content: "Découvrez nos meilleurs produits au meilleur prix et commandez sur WhatsApp.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Store",
          name: SITE.name,
          email: SITE.email,
          telephone: `+${SITE.whatsappNumber}`,
          address: SITE.address,
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const featured = PRODUCTS.filter((product) => product.available).slice(0, 3);

  return (
    <div>
      <section className="bg-hero border-b border-border">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-20 lg:grid-cols-2 lg:py-28">
          <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
            <img
              src={logo}
              alt="Logo Devcess"
              width={480}
              height={120}
              className="h-20 w-auto sm:h-28"
            />
            <h1 className="text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Bienvenue chez{" "}
              <span className="text-gradient-brand">Devcess</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {SITE.tagline}
            </p>
            <Button asChild size="lg" className="bg-gradient-brand shadow-elevated">
              <Link to="/produits">Voir nos produits</Link>
            </Button>
          </div>
          <div className="relative">
            <img
              src={heroBanner}
              alt="Parfums et accessoires Devcess"
              width={1600}
              height={912}
              className="w-full rounded-2xl border border-border object-cover shadow-elevated"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-bold text-foreground">Nos produits phares</h2>
          <Link to="/produits" className="text-sm font-medium text-primary hover:underline">
            Tout voir
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
