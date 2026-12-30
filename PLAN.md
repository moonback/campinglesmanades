# PLAN — Refonte Camping Les Manades

## Direction artistique

- Positionnement : hôtellerie de plein air familiale, chaleureuse et soignée, sans codes visuels artificiellement luxueux.
- Palette : pin profond `#183D32`, sauge `#A7B49A`, ivoire `#F7F5EE`, sable `#E9E0D0`, argile `#B96D4E`, encre `#202923`.
- Typographies : Cormorant Garamond pour les titres éditoriaux ; DM Sans pour l'interface et les textes.
- Photographie : priorité absolue aux photos originales du camping fournies avec autorisation. Dans cette première livraison, les visuels distants sont uniquement des illustrations de paysages/destination et ne sont jamais présentés comme des photos du camping. Les photos du camping, logo vectoriel et plan sont à obtenir auprès du propriétaire.
- Composition : grands aplats ivoire, surfaces vert profond, titres à fort contraste, grille asymétrique, espaces généreux, lignes fines et accent terracotta mesuré.
- Motion : transitions courtes, apparition discrète, aucun mouvement essentiel à la compréhension.

## Architecture technique

- Next.js App Router, React, TypeScript strict.
- Tailwind CSS v4 via plugin PostCSS, avec tokens CSS natifs pour le design system.
- Lucide React pour les pictogrammes.
- Pages statiques pré-rendues via route dynamique `/[slug]` et contenu centralisé ; accueil dédié.
- Composants isolés : Header, Footer, BookingCTA, Hero, FAQAccordion, Gallery, ContactForm.
- API route `/api/contact` : envoi via Resend ; variables `RESEND_API_KEY`, `CONTACT_EMAIL`, `CONTACT_FROM_EMAIL`. En mode non configuré, formulaire affiche une consigne explicite et le lien email reste disponible.
- Réservation : redirection vers Secureholiday, aucun moteur interne ni disponibilité simulée.
- SEO : metadata par page, Open Graph, sitemap, robots, JSON-LD LocalBusiness/Campground.
- Accessibilité : navigation clavier, labels, focus, boutons explicites, accordéons natifs, galerie avec dialogue et Escape.

## Arborescence

```
app/
  [slug]/page.tsx
  api/contact/route.ts
  globals.css
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
components/
  layout/{Header,Footer}.tsx
  sections/{PageHero,BookingBand,FeatureGrid}.tsx
  ui/{Button,ContactForm,FAQAccordion,Gallery}.tsx
lib/{content,site}.ts
public/images/README.md
types/index.ts
AUDIT.md
PLAN.md
README.md
```

## Arborescence de pages

Accueil, Notre camping, Hébergements, Emplacements, Aire de service, Galerie, La région, Contact, FAQ, Tarifs 2027, Plan du camping, Réservation, Balades à vélo, Devenir propriétaire, CGV, Mentions légales.

## Règles de contenu

- Les informations publiées en ligne au 30/12/2026 servent de base, avec les contradictions listées dans AUDIT.md.
- Ne pas afficher comme certifiés les avis, prix, distances ou prestations non confirmés.
- Les tarifs 2027 détaillés sont présentés comme grille observée et accompagnés d'une invitation à vérifier auprès du camping ; frais de dossier exclus tant que la valeur 5 €/15 € n'est pas arbitrée.
- Ne pas inventer le contenu du plan : prévoir un espace explicatif et indiquer que le plan original est à intégrer après réception.
- Pas de faux avis clients ni de photos d'un autre camping.

## Validation et limites de livraison

- Le dépôt était vide et aucun environnement local/browser de build n'est accessible depuis le connecteur GitHub seul. Le code est créé dans le dépôt ; build, navigation responsive réelle, tests de formulaire et contrôle Lighthouse restent à exécuter dans un environnement Node après clonage.
- Les médias du camping sont protégés selon les mentions légales : autorisation écrite requise.
- L'adresse Secureholiday est conservée ; le moteur externe n'a pas été inspectable lors de l'audit.
