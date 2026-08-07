import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import logo from "@/assets/devcess-logo.png";
import { SITE } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary/40">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <img
            src={logo}
            alt="Logo Devcess"
            width={160}
            height={40}
            loading="lazy"
            className="h-9 w-auto"
          />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            {SITE.name} — votre boutique en ligne de confiance. Commandez en quelques clics,
            recevez rapidement.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Navigation</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/" className="transition-colors hover:text-primary">
                Accueil
              </Link>
            </li>
            <li>
              <Link to="/produits" className="transition-colors hover:text-primary">
                Produits
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-primary">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Contact</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <MessageCircle className="size-4 text-accent" /> +{SITE.whatsappNumber}
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-accent" /> {SITE.email}
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-accent" /> {SITE.address}
            </li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a
              href={SITE.socials.facebook}
              aria-label="Facebook"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <Facebook className="size-5" />
            </a>
            <a
              href={SITE.socials.instagram}
              aria-label="Instagram"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <Instagram className="size-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {SITE.name}. Tous droits réservés.
      </div>
    </footer>
  );
}
