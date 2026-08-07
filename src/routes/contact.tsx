import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { SITE } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Devcess" },
      {
        name: "description",
        content:
          "Contactez Devcess par WhatsApp, e-mail ou via le formulaire. Notre support client vous répond rapidement.",
      },
      { property: "og:title", content: "Contact — Devcess" },
      {
        property: "og:description",
        content: "Contactez l'équipe Devcess par WhatsApp, e-mail ou formulaire.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Veuillez saisir votre nom.").max(100),
  email: z.string().trim().email("Adresse e-mail invalide.").max(255),
  message: z.string().trim().min(5, "Votre message est trop court.").max(1000),
});

function ContactPage() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  type Field = "name" | "email" | "message";
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as Field;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    const message = `*Message depuis le site ${SITE.name}*\n\nNom : ${parsed.data.name}\nE-mail : ${parsed.data.email}\n\n${parsed.data.message}`;
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    toast.success("Message prêt à être envoyé sur WhatsApp !");
    setValues({ name: "", email: "", message: "" });
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12">
      <header className="text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Contactez-nous
        </h1>
        <p className="mt-3 text-muted-foreground">
          Une question sur un produit ou une commande ? Nous sommes à votre écoute.
        </p>
      </header>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <a
            href={whatsappUrl(`Bonjour ${SITE.name}, j'ai une question.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="card-lift flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-soft"
          >
            <span className="inline-flex size-11 items-center justify-center rounded-lg bg-secondary text-accent">
              <MessageCircle className="size-5" />
            </span>
            <span>
              <span className="block font-semibold text-foreground">WhatsApp</span>
              <span className="block text-sm text-muted-foreground">+{SITE.whatsappNumber}</span>
            </span>
          </a>

          <a
            href={`mailto:${SITE.email}`}
            className="card-lift flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-soft"
          >
            <span className="inline-flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
              <Mail className="size-5" />
            </span>
            <span>
              <span className="block font-semibold text-foreground">E-mail</span>
              <span className="block text-sm text-muted-foreground">{SITE.email}</span>
            </span>
          </a>

          <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-soft">
            <span className="inline-flex size-11 items-center justify-center rounded-lg bg-secondary text-primary">
              <MapPin className="size-5" />
            </span>
            <span>
              <span className="block font-semibold text-foreground">Adresse</span>
              <span className="block text-sm text-muted-foreground">{SITE.address}</span>
            </span>
          </div>

          <div className="flex gap-3 pt-2">
            <a
              href={SITE.socials.facebook}
              aria-label="Facebook"
              className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Facebook className="size-5" />
            </a>
            <a
              href={SITE.socials.instagram}
              aria-label="Instagram"
              className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Instagram className="size-5" />
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-xl border border-border bg-card p-6 shadow-soft"
        >
          <div className="space-y-2">
            <Label htmlFor="name">Nom</Label>
            <Input
              id="name"
              value={values.name}
              maxLength={100}
              onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            />
            {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              value={values.email}
              maxLength={255}
              onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            />
            {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              rows={5}
              value={values.message}
              maxLength={1000}
              onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
            />
            {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
          </div>
          <Button type="submit" className="w-full bg-gradient-brand">
            Envoyer le message
          </Button>
        </form>
      </div>
    </div>
  );
}
