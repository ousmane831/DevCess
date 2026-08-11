import { createFileRoute, Link } from "@tanstack/react-router";
import heroShopping from "@/assets/hero-shopping.jpg";
import { SITE } from "@/config/site";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/data/products";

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

const FEATURED = PRODUCTS.slice(0, 3);

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden"
      >
        <img
          src={heroShopping}
          alt="Sac de shopping Devcess entouré de produits high-tech et parfum"
          width={1920}
          height={1280}
          className="absolute inset-0 size-full object-cover"
        />
        <div className="bg-hero-overlay absolute inset-0" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center">
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-primary-foreground/70">
            Boutique en ligne · Livraison rapide
          </p>
          <h1 className="text-5xl font-extrabold leading-tight text-primary-foreground md:text-7xl">
            Bienvenue chez <span className="text-gradient-brand italic">Devcees</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/85">
            {SITE.tagline} Commandez en quelques clics et recevez votre colis directement chez vous.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-gradient-brand rounded-full shadow-elevated">
              <Link to="/produits">Voir nos produits</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-primary-foreground/40 bg-transparent text-primary-foreground backdrop-blur-sm hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link to="/contact">Nous contacter</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* PRODUITS PHARES */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <header className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Nos produits phares
          </h2>
          <p className="mt-3 text-muted-foreground">
            Une sélection de nos articles les plus appréciés.
          </p>
        </header>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button asChild size="lg" variant="outline" className="rounded-full">
            <Link to="/produits">Voir tous les produits</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
