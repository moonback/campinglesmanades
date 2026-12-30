# Plan de refonte — Camping Les Manades

## Direction artistique
Palette provençale : vert pin #183D32, vert profond #102B22, sauge #A7B49A, ivoire #F7F5EE, sable #E9E0D0, terracotta #B96D4E. Titres Cormorant Garamond, interface DM Sans. Composition éditoriale, grands espaces, grille asymétrique, traits fins, interactions discrètes et fluides. Pas de photos génériques présentées comme le camping.

## Architecture
Next.js App Router, React 19, TypeScript strict, Tailwind CSS v4, Lucide React. Contenus centralisés dans lib/content.ts ; coordonnées dans lib/site.ts. Pages pré-rendues via /[slug], accueil dédié. Composants séparés pour header/footer, hero, CTA, FAQ, galerie et formulaires. API contact via Resend. Réservation vers Secureholiday, sans moteur interne.

## Pages
Accueil, Notre camping, Hébergements, Emplacements, Aire de service, Galerie, La région, Contact, FAQ, Tarifs, Plan, Réservation, Balades à vélo, Devenir propriétaire, CGV, Mentions légales.

## SEO et accessibilité
Metadata par page, canonical, Open Graph, sitemap, robots, données structurées Campground, maillage interne, labels, focus clavier, navigation mobile, accordéons accessibles, galerie plein écran, reduced motion.

## Règles de contenu
Les données commerciales du site existant sont reproduites avec prudence et les divergences figurent dans AUDIT.md. Les photos du camping, le logo et le plan nécessitent une autorisation écrite. Les prix et disponibilités sont confirmés par Secureholiday/le gestionnaire.

## Limites de validation
Le code est commité via GitHub ; aucun environnement Node ou navigateur de prévisualisation n'était disponible pendant la réalisation. Les tests de build, responsive, console, formulaire et Lighthouse restent à exécuter localement. Les clés Resend doivent être configurées et les médias authentiques remis par le propriétaire.