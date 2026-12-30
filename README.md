# Camping Les Manades — refonte

Site vitrine responsive du Camping Les Manades à Arles, construit avec Next.js App Router, TypeScript, Tailwind CSS v4 et Lucide React.

## Installation

Prérequis : Node.js 20.9 ou supérieur et npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Ouvrir http://localhost:3000.

## Scripts

- `npm run dev` : développement local.
- `npm run build` : compilation de production.
- `npm run start` : démarrer le serveur compilé.
- `npm run typecheck` : vérification TypeScript.
- `npm run lint` : commande de lint Next.js (à adapter si votre version Next.js déplace la commande vers ESLint).

## Formulaire de contact

L'API `POST /api/contact` transmet les demandes via Resend. Créez une clé API et configurez dans `.env.local` :

- `RESEND_API_KEY` : clé API Resend.
- `CONTACT_EMAIL` : adresse de réception (par défaut contact@campinglesmanades.com).
- `CONTACT_FROM_EMAIL` : expéditeur vérifié dans Resend, sous la forme `Camping Les Manades <contact@votre-domaine.fr>`.

Sans ces trois variables, le formulaire renvoie un message explicite invitant à utiliser l'adresse email du camping. Aucun faux accusé de réception n'est affiché.

## Réservation

Les CTA ouvrent le parcours externe officiel : https://reservation.secureholiday.net/fr/18527. Les disponibilités et paiements ne sont pas simulés dans le site.

## Contenu et SEO

Les contenus sont centralisés dans `lib/content.ts` et les coordonnées dans `lib/site.ts`. Les pages incluent métadonnées, Open Graph, sitemap, robots.txt et données structurées Campground. Les informations commerciales divergentes sont signalées dans `AUDIT.md`.

## Déploiement

Déployer sur une plateforme compatible Next.js (par exemple Vercel ou un serveur Node). Définir les variables d'environnement de production, connecter le domaine, puis vérifier les formulaires, la réservation, les redirections, les métadonnées et le sitemap.

## Médias et validation propriétaire

Consulter `public/images/README.md`. Les photographies authentiques, le logo et le plan du camping doivent être remis ou autorisés par écrit par le propriétaire. Les images actuelles de paysages sont des illustrations de destination, pas des photographies de l'établissement.

## Contrôles restant à effectuer

Le dépôt a été alimenté via l'API GitHub ; aucun environnement Node ou navigateur de prévisualisation n'était disponible pendant cette intervention. Exécuter localement `npm install`, `npm run typecheck` et `npm run build`, puis tester les pages sur mobile/tablette/desktop, les liens externes, la lightbox, les filtres FAQ, l'envoi Resend et Lighthouse avant mise en production.