# Devcess Shop

Prompt Lovable – Site e-commerce Devcess

Crée un site web e-commerce moderne, professionnel et responsive nommé Devcess.

Objectif

Le site permet de présenter des produits et de passer une commande directement via WhatsApp, avec un panier et un formulaire de commande.

Design

enleve le background du logo et inspire sur la couleur du logo pour le design 

Menu de navigation

* Accueil

* Produits

* Contact

Page Accueil

* Grande bannière avec le logo Devcess.

* Titre :

    Bienvenue chez Devcess

* Sous-titre :

    Découvrez nos meilleurs produits au meilleur prix.

* Bouton :

    Voir les produits

* Section présentant les avantages :

    * Livraison rapide

    * Produits de qualité

    * Paiement sécurisé

    * Support client disponible

Page Produits

Afficher les produits sous forme de cartes contenant :

* Image du produit

* Nom

* Prix

* Description courte

* Statut :

    * Disponible (badge vert)

    * Indisponible (badge rouge)

* Bouton Ajouter au panier (désactivé si le produit est indisponible).

Ajouter un filtre en haut de la page :

* Tous

* Disponible

* Indisponible

Le filtre doit mettre à jour les produits instantanément sans recharger la page.

Panier

Créer un panier moderne avec :

* Liste des produits ajoutés

* Quantité (+ et -)

* Suppression d’un produit

* Sous-total

* Total

* Bouton Commander sur WhatsApp

Formulaire de commande

Avant l’envoi vers WhatsApp, afficher un formulaire contenant :

* Nom complet

* Numéro de téléphone

* Adresse de livraison

* Ville

* Commentaire (optionnel)

Après validation, générer automatiquement un message WhatsApp contenant :

* Les informations du client

* La liste des produits

* Les quantités

* Le total de la commande

Puis ouvrir automatiquement WhatsApp avec ce message prérempli.

Page Contact

Afficher :

* Numéro WhatsApp

* Adresse e-mail

* Adresse (optionnelle)

* Formulaire de contact

* Icônes des réseaux sociaux

Fonctionnalités

* Recherche de produits.

* Notifications lorsque l’utilisateur ajoute un produit au panier.

* Badge indiquant le nombre d’articles dans le panier.

* Conservation du panier après actualisation de la page (Local Storage).

* Animations douces lors de l’ajout ou de la suppression d’un produit.

* Site optimisé pour le référencement (SEO).

Technologies souhaitées

* React

* TypeScript

* Tailwind CSS

* Icônes Lucide

* Local Storage pour le panier

* Architecture propre et facilement évolutive

Le code doit être bien organisé, professionnel, performant et prêt à être déployé.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://devcess-order-now.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/56aa514b-7414-49fe-b3e4-a16b0da00e0d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
