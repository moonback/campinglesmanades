# AUDIT — Camping Les Manades

Date de consultation : 30 décembre 2026  
Site audité : https://campinglesmanades.com/  
Dépôt : https://github.com/moonback/campinglesmanades (branche `main`, dépôt vide à l'ouverture)

## Méthode et limites

Audit effectué par navigation des liens du menu principal, des liens du footer et des pages secondaires accessibles. Les contenus ci-dessous sont ceux observés en ligne ; les éléments commerciaux contradictoires sont signalés et ne doivent pas être arbitrés par supposition. Le prestataire de réservation Secureholiday est lié depuis le site, mais sa page de réservation (https://reservation.secureholiday.net/fr/18527) n'a pas pu être inspectée avec l'outil de navigation. Les interactions de formulaire et les versions réelles mobile/tablette ne peuvent pas être testées par une simple lecture des pages indexées ; elles sont donc marquées comme non vérifiées. Aucune photographie du site n'est copiée : les mentions légales déclarent les médias protégés et leur réutilisation soumise à autorisation écrite.

## Inventaire des pages

| Page | Objectif / contenu | Structure et fonctionnalités observées | SEO / liens |
|---|---|---|---|
| Accueil (/ et /index.html) | Présenter le camping, ses atouts et déclencher la réservation. | Hero « Votre havre en Camargue », chiffres clés (70 emplacements, 3 étoiles, note Google affichée 4,7/5 et 125 avis, 5 km d'Arles), équipements, 4 gammes, emplacements nus, avis, région, accès bus, CTA répétés. | H1 localisé Arles/Camargue ; liens vers pages camping, hébergements, tarifs, région, contact, réservation, avis Google, réseaux et Maps. |
| Notre camping (/Notre-Camping.html) | Détailler l'expérience et les équipements. | Présentation des gammes, informations pratiques (horaires, adresse, conditions), CTA réservation/contact. | H1 et contenu local ; liens hébergements et réservation. |
| Aire de service (/Aire-de-Service.html) | Convertir les camping-caristes de passage. | Accès annoncé 24h/24, 7j/7 et toute l'année ; eau 3 €/10 min, vidange eaux usées gratuite, électricité 3 €/30 min ; autonomie, paiement espèces/carte, éclairage, emplacement à l'entrée. | Page dédiée et requêtes camping-car/aire de service/Arles ; liens vers emplacements et contact. |
| Hébergements (/Hebergements.html) | Présenter les locatifs et emplacements. | Confort, Premium, Prestige avec jacuzzi, Famille 3 chambres ; descriptifs d'équipement, capacités, prix d'appel, photos légendées ; emplacements nus 100–150 m² avec eau/électricité. | H1, liens d'ancrage par gamme, CTA vers Secureholiday et tarifs. |
| La région (/Region.html) | Inspirer les visites autour d'Arles. | Arles, Camargue, plages, sites incontournables, événements ; distances affichées : Arles 5 km, Baux 20 km, Saint-Rémy 20 km, Saintes-Maries 35 km, Pont du Gard 50 km, Fontvieille 13 km. | H1 local, liens d'ancrage internes ; CTA réservation. Distances à revérifier avant publication. |
| Galerie (/Galerie.html) | Donner à voir le camping et la destination. | Filtres « Tout voir », Camping, Piscines & Loisirs, Hébergements, La région ; compteur 41 médias (11, 7, 12, 10 annoncés), vignettes et lightbox (boutons précédent/suivant/fermer). | Alt descriptifs sur les médias ; CTA réservation/hébergements. Les médias réels ne sont pas réutilisés sans accord. |
| Contact (/Contact.html) | Répondre aux questions et orienter vers la réservation en ligne. | Téléphone, email, adresse, horaires, Google Maps, réseaux ; avertissement qu'une réservation ne peut être validée par téléphone/email ; formulaire de contact non présent dans le contenu observé. | Liens tel:, mailto:, Maps, réseaux, réservation. |
| FAQ (/FAQ.html) | Lever les freins à la réservation. | Filtres par catégories : réservation, séjour/arrivée, hébergements, équipements, règles/animaux ; questions en accordéons. Réponses sur acompte, délais, annulation, paiements, horaires, cautions, équipements et restrictions. | Contenu riche longue traîne ; liens vers réservation/contact. |
| Tarifs (/Tarifs.html) | Expliquer les prix par saison. | Tableaux par gamme et saison, emplacements, week-ends Féria et conditions. | Page commerciale à forte intention ; CTA réservation/hébergements. |
| Plan du camping (/Plan-du-Camping.html) | Aider à se repérer. | Image du plan, téléchargement, impression, légende équipements et CTA réservation. | Alt image, liens hébergements et réservation. Plan graphique existant à récupérer avec autorisation. |
| Réservation | Convertir vers le moteur externe. | Lien Secureholiday /fr/18527, sélection du séjour gérée par le prestataire. | Lien externe. Le moteur n'a pas été inspectable ; ne pas le remplacer par un faux moteur. |
| CGV (/CGV.html) | Informer sur les règles contractuelles. | Prestations, règlement, acompte, réservation, annulation, responsabilité et règlement intérieur en sections repliables. | Document légal lié depuis le footer ; validation juridique du texte actuel nécessaire. |
| Mentions légales (/Mentions-Legales.html) | Informations éditeur et données personnelles. | SAS Camping Les Manades, SIRET 80325669200051, adresse, téléphone, email, hébergeur Hostinger, propriété intellectuelle, RGPD, cookies et liens. | Page légale footer. Vérifier les coordonnées de l'hébergeur et le contenu RGPD avant mise en production. |
| Devenir propriétaire (/Proprietaire.html) | Générer des demandes d'acquisition de mobil-home. | Avantages, sous-location sous conditions, budgets indicatifs (40–50 k€ et 55–80 k€), formulaire détaillé, processus en 4 étapes. | Page de conversion secondaire ; formulaire à connecter et allégations de rentabilité à valider juridiquement. |
| Balades à vélo (/Balades-Velo.html) | Proposer des itinéraires au départ du camping. | 6 circuits annoncés, courts et longs, distances/durées/difficultés, étapes, conseils, liens Google Maps. | Longue traîne tourisme/vélo ; itinéraires et liens externes à revérifier avant publication. |

## Menu, footer et parcours

- Menu principal : Notre camping, Aire de service, Hébergements, La région, Galerie, Contact, Réserver.
- Le footer ajoute FAQ, Devenir propriétaire, Tarifs, Plan du camping, CGV, Mentions légales et Balades à vélo.
- CTA de réservation répétés dans le header, les pages et le footer ; cible observée : Secureholiday.
- Parcours principal : découverte du camping → comparaison des hébergements/équipements → consultation des tarifs/FAQ → moteur externe.
- Parcours secondaire : camping-cariste → aire de service → contact ou séjour.
- Réassurance observée : classement 3 étoiles, note Google affichée, nombre d'avis, acompte, horaires, saison, coordonnées, équipements.
- Avis clients et note Google sont des données externes variables : ne pas les recopier comme témoignages statiques sans source/autorisation et actualisation.
- La navigation mobile présente un bouton de fermeture et une navigation compacte dans le texte indexé ; comportement tactile, focus, scroll et points de rupture non vérifiés.
- Aucun détail d'animation n'est mesurable avec la capture textuelle ; aucun comportement de formulaire ne peut être déclaré fonctionnel sur cette base.

## Informations commerciales relevées et incohérences à résoudre

| Sujet | Valeurs observées | Action |
|---|---|---|
| Saison | Pages actuelles annoncent 1 avril–31 octobre 2027 ; anciennes sections indexées 2026. FAQ mentionne une basse saison commençant le 27 septembre et finissant le 31 mars, ce qui inclut une période de fermeture. | Afficher la saison 2027 comme information publiée, demander confirmation avant reconduction. |
| Frais de dossier | FAQ 2027 : 15 € ; Tarifs 2027 : 5 € ; ancienne page Tarifs 2026 : 5 €. | Ne pas publier de montant non confirmé ; faire confirmer par le gestionnaire. |
| Mobil-home Prestige | Page d'accueil : dès 650 €/semaine ; page Hébergements : dès 650 € (ancienne version) ; page Tarifs 2027 : 750 €/semaine basse, 900 € moyenne, 1 200 € haute ; page Hébergements plus récente indique dès 700 €. | Le tableau saisonnier 2027 est la source détaillée, mais demander confirmation de la grille avant lancement. |
| Emplacements nus | Accueil : dès 25 €/nuit ; FAQ : dès 15 €/nuit (basse saison) ; Hébergements : dès 15 € ; Tarifs 2027 : forfait 2 pers. 25 € basse/moyenne et 35 € haute. | Préférer la grille 2027 et faire confirmer les conditions. |
| Prestige | Accueil : jusqu'à 4 pers. ; page Hébergements : description incohérente (2 chambres) ; FAQ le regroupe dans les gammes sans capacité détaillée. | Capacité 4 pers. publiée, configuration exacte à confirmer. |
| Arrivée / départ | Accueil/contact 2027 : arrivée 15h, locatifs départ 10h, emplacements départ 12h ; anciennes pages : horaires différents. | Retenir les horaires 2027 actuels. |
| Acompte / solde | Acompte 30 %, solde un mois avant ; paiement intégral si réservation à moins de 30 jours. | Cohérent entre FAQ/CGV. |
| Paiements | FAQ cite espèces, carte en ligne, ANCV ; CGV précise carte/espèces pour le solde, acompte en ligne. | Clarifier les formats ANCV et les étapes de paiement. |
| Animaux | Tarifs 2027 : animaux en laisse, carnet vaccinal, 10 kg max., un par emplacement. | Conditions à confirmer, notamment pour les locatifs. |
| Aire de service | Eau 3 €/10 min, vidange gratuite, électricité 3 €/30 min ; 24/7 toute l'année. | Vérifier les prix et les moyens de paiement sur la borne avant lancement. |
| Avis | Accueil affiche 4,7/5 et 125 avis ; citations datées 2026. | Utiliser un flux Google ou retirer les avis si les droits/actualisation ne sont pas assurés. |
| Accès bus | Arrêt « La Bienheureuse », ligne Agglo 30, annoncé toutes les heures du lundi au samedi. | Horaires saisonniers à vérifier auprès du réseau. |

## Médias et droits

Le site présente des photos du camping (réception, piscine/toboggans, bar-restaurant, aire de jeux, pétanque, mobil-homes, emplacements, aire de service) et de la région (chevaux, flamants, Arles, plages, Pont du Gard). La galerie annonce 41 images. Les mentions légales indiquent que les photos, textes, logos et vidéos appartiennent au camping ou à ses partenaires et interdisent la réutilisation sans autorisation écrite. Le dépôt GitHub était vide : aucun média source n'y était disponible. Les photos du camping et le plan ne doivent donc être importés qu'après remise/autorisation du propriétaire. La refonte peut employer temporairement des visuels éditoriaux de destination clairement distincts de photographies du camping.

## SEO et qualité d'expérience

- Conserver des URLs lisibles et des pages dédiées à chaque intention : camping à Arles, hébergement, emplacement, aire camping-car, tarifs, FAQ, région.
- Un seul H1 par page, titres descriptifs, métadonnées uniques, canonical, Open Graph, sitemap, robots, données structurées Camping / LocalBusiness / FAQ lorsque pertinentes.
- Ajouter des liens contextuels entre hébergements, tarifs, FAQ, contact et réservation.
- Améliorer le mobile : menu clavier/tactile, CTA réservation visible, tableaux tarifaires scrollables, images responsive, accordéons accessibles.
- Améliorer l'accessibilité : focus visible, contrastes, labels, alt utiles, fermeture lightbox par Escape, piège de focus et retour du focus.
- Formulaires : la page Contact actuelle invite à écrire par email ; la page Propriétaire contient un formulaire avec confirmation apparente. La réception réelle côté serveur n'a pas été vérifiée.

## Recommandations de refonte

1. Créer une direction artistique provençale sobre : vert pin, sauge, ivoire, sable, terracotta ; typographies éditoriales et sans-serif lisibles.
2. Mettre la réservation externe en CTA constant sans inventer de disponibilité ni de prix calculés.
3. Construire un contenu centralisé et daté pour les tarifs, horaires et conditions.
4. Traiter séparément les pages camping, hébergements, emplacements, aire de service, région, galerie, contact, FAQ, tarifs, plan, CGV, mentions légales, propriétaire et vélo.
5. Implémenter les interactions réellement utiles : menu responsive, filtres galerie, lightbox, FAQ, formulaire contact/propriétaire avec envoi serveur configuré.
6. Prévoir un registre d'informations à confirmer avant publication et une validation finale par l'exploitant.
