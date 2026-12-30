# Camping Les Manades — refonte

Site vitrine responsive construit avec Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4 et Lucide React.

## Installation
Node.js 20.9+ (Node 22 recommandé) et npm :
```bash
npm install
cp .env.example .env.local
npm run dev
``
Ouvrir http://localhost:3000.

## Scripts
- `npm run dev` : développement.
- `npm run build` : build production.
- `npm run start` : serveur production.
- `npm run lint` : ESLint.
- `npm run typecheck` : TypeScript.

Le workflow GitHub Actions exécute lint, vérification TypeScript et build de production à chaque push sur `main` et sur les pull requests.

## Formulaire
L'API `POST /api/contact` utilise Resend. Configurer `RESEND_API_KEY`, `CONTACT_EMAIL` et `CONTACT_FROM_EMAIL` dans .env.local. L'expéditeur doit être vérifié dans Resend. Sans configuration, le formulaire affiche une erreur explicite et propose l'adresse email du camping.

## Réservation
Lien officiel externe : https://reservation.secureholiday.net/fr/18527. Les disponibilités et paiements ne sont pas simulés.

## Contenu & médias
Les données sont dans `lib/content.ts` et `lib/site.ts`. Voir AUDIT.md pour les incohérences de prix/conditions et public/images/README.md pour les droits médias. Les images actuelles sont des illustrations de destination, pas des photos du camping.

## Déploiement
Déployer sur une plateforme compatible Next.js, configurer les variables Resend, domaine et HTTPS. Vérifier les formulaires, la réservation, les redirections, les métadonnées, le sitemap et le rendu sur mobile/tablette/desktop.

## Tests restant à effectuer
Exécuter `npm install`, `npm run typecheck`, `npm run build`, puis tester les pages, les liens, la lightbox, les filtres FAQ, l'envoi Resend et Lighthouse. Le connecteur GitHub utilisé pour cette livraison ne fournit pas d'environnement local de build/navigateur.