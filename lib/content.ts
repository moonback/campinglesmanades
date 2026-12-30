import type { FAQItem, PageContent } from "@/types";

export const navItems = [
  { label: "Le camping", href: "/notre-camping" },
  { label: "Hébergements", href: "/hebergements" },
  { label: "La région", href: "/la-region" },
  { label: "Galerie", href: "/galerie" },
  { label: "Contact", href: "/contact" }
];

export const pages: PageContent[] = [
  { slug: "notre-camping", eyebrow: "L'esprit des Manades", title: "Un camping à taille humaine, aux portes de la Camargue", intro: "À quelques kilomètres d'Arles, retrouvez le plaisir des vacances en plein air, entre nature provençale et moments partagés.", description: "Découvrez le Camping Les Manades, établissement familial classé 3 étoiles à Arles.", sections: [
    { title: "Un point de départ pour découvrir la Camargue", body: "Le camping se situe au 4585 Route de la Crau, à Arles, à environ 5 km du centre-ville selon les informations publiées par l'établissement. Il accueille les voyageurs en mobil-home et sur emplacements nus.", items: ["Environ 70 emplacements annoncés", "Classement 3 étoiles annoncé", "Ouverture publiée : du 1er avril au 31 octobre 2027"] },
    { title: "Des équipements pour profiter du séjour", body: "Le site présente un espace aquatique de trois bassins dont un chauffé, des toboggans, un bar-restaurant ouvert à partir de mai, une aire de jeux et un terrain de pétanque. Les dates d'ouverture des équipements peuvent varier.", items: ["Espace aquatique et transats", "Bar et restaurant", "Aire de jeux pour enfants", "Terrain de pétanque", "Sanitaires communs pour les emplacements"] },
    { title: "Informations pratiques", body: "L'accueil est annoncé ouvert chaque jour de 8h à 12h et de 14h à 19h. Arrivée à partir de 15h ; départ avant 10h en locatif et avant 12h sur emplacement. Une arrivée après 19h entraîne un supplément annoncé de 10 € par heure." }
  ] },
  { slug: "hebergements", eyebrow: "Séjourner aux Manades", title: "Votre hébergement en Camargue", intro: "Quatre gammes de mobil-homes et des emplacements nus pour choisir le rythme de vos vacances.", description: "Mobil-homes Confort, Premium, Prestige et Famille, ainsi que des emplacements de camping à Arles.", sections: [
    { title: "Gamme Confort", body: "Mobil-home annoncé pour 4 personnes : une chambre parentale avec lit 140 × 190, une chambre avec deux lits 80 × 190, cuisine équipée, climatisation réversible, terrasse privative, télévision, salle d'eau et toilettes séparées. Prix d'appel relevé sur le site : 450 €/semaine ; grille saisonnière à confirmer." },
    { title: "Gamme Premium", body: "Mobil-home neuf annoncé pour 4 personnes, avec deux chambres, cuisine équipée, climatisation réversible, terrasse ombragée, télévision, salle d'eau et toilettes séparées. Prix d'appel relevé : 550 €/semaine ; grille saisonnière à confirmer." },
    { title: "Gamme Prestige", body: "Gamme avec jacuzzi privatif et double terrasse. Le descriptif et la capacité divergent entre les pages du site ; la page d'accueil annonce jusqu'à 4 personnes. Configuration et tarifs à confirmer avant publication définitive." },
    { title: "Gamme Famille", body: "Mobil-home d'environ 35 m² annoncé pour 6 personnes, avec trois chambres, cuisine équipée, climatisation, terrasse, télévision et salle d'eau avec toilettes séparées. Prix d'appel relevé : 700 €/semaine." },
    { title: "Emplacements nus", body: "Parcelles annoncées de 100 à 150 m², adaptées aux tentes, caravanes et camping-cars, avec point d'eau et branchement électrique sur chaque emplacement, sanitaires communs et accès aux équipements du camping. Les caravanes double essieu ne sont pas admises." }
  ] },
  { slug: "emplacements", eyebrow: "En plein air", title: "Des emplacements pour prendre le temps", intro: "Installez votre tente, votre caravane ou votre camping-car dans un espace de 100 à 150 m².", description: "Emplacements de camping avec eau et électricité au Camping Les Manades à Arles.", sections: [
    { title: "Votre espace en plein air", body: "Le site annonce des emplacements de 100 à 150 m², avec eau et électricité sur chaque parcelle. L'ombrage varie selon l'emplacement.", items: ["Tentes, caravanes et camping-cars", "Eau et électricité annoncées sur chaque emplacement", "Sanitaires communs", "Accès aux piscines et équipements inclus dans le séjour", "Caravanes double essieu non admises"] },
    { title: "Tarifs publiés pour 2027", body: "La grille en ligne affiche un forfait deux personnes à 25 €/nuit en basse et moyenne saison et 35 €/nuit en haute saison. Personne supplémentaire : 10 €/nuit, dans la limite de six personnes par emplacement. Confirmez le montant et les conditions au moment de réserver." }
  ] },
  { slug: "aire-de-service", eyebrow: "Étape camping-car", title: "L'aire de service des Manades", intro: "Une aire annoncée à l'entrée du camping, en accès autonome 24h/24 et 7j/7.", description: "Aire de service camping-car à Arles : eau, vidange et électricité.", sections: [
    { title: "Les services annoncés", body: "Eau claire : 3 € pour 10 minutes. Vidange des eaux grises et eaux noires : gratuite. Recharge électrique : 3 € pour 30 minutes. Tarifs à vérifier sur la borne avant utilisation.", items: ["Accès autonome, sans clé ni code", "Paiement annoncé par espèces ou carte bancaire", "Signalétique sur place", "Éclairage nocturne annoncé", "Disponibilité annoncée toute l'année"] },
    { title: "Besoin d'aide ?", body: "Pour toute question ou difficulté avec la borne, contactez le camping au 04 90 96 25 95 ou à contact@campinglesmanades.com." }
  ] },
  { slug: "la-region", eyebrow: "Arles · Camargue · Provence", title: "La Camargue comme horizon", intro: "Arles et ses pierres antiques, les paysages du delta du Rhône, les villages des Alpilles et le littoral méditerranéen.", description: "Découvrir Arles, la Camargue, les Saintes-Maries-de-la-Mer et la Provence depuis le camping.", sections: [
    { title: "Arles, cité d'histoire", body: "À environ 5 km selon le site, Arles invite à découvrir ses arènes, son théâtre antique, les thermes de Constantin, l'abbaye de Montmajour et la Fondation Vincent van Gogh." },
    { title: "La Camargue, territoire vivant", body: "Marais, sansouïres, étangs et plages dessinent un paysage singulier. La région est connue pour ses flamants roses, ses chevaux et ses taureaux. Respectez les espaces naturels et les zones protégées." },
    { title: "Les escapades autour d'Arles", body: "Le site cite notamment les Saintes-Maries-de-la-Mer, les Baux-de-Provence, Saint-Rémy-de-Provence, Fontvieille, les plages de Beauduc et de Piémanson, ainsi que le Pont du Gard. Les distances affichées par le camping sont indicatives et les accès peuvent évoluer." }
  ] },
  { slug: "contact", eyebrow: "Nous sommes à votre écoute", title: "Contact & accès", intro: "Une question sur le camping ou votre séjour ? Écrivez-nous, appelez-nous ou préparez votre itinéraire.", description: "Coordonnées et accès au Camping Les Manades, 4585 Route de la Crau, Arles.", sections: [
    { title: "Coordonnées", body: "4585 Route de la Crau, 13280 Arles, France. Téléphone : 04 90 96 25 95. Email : contact@campinglesmanades.com. Accueil annoncé tous les jours de 8h à 12h et de 14h à 19h." },
    { title: "Réservation", body: "Le site précise qu'une réservation ne peut pas être validée par téléphone ou email : l'acompte doit être versé via le système de réservation en ligne Secureholiday. Pour les disponibilités, utilisez le bouton Réserver." }
  ] },
  { slug: "faq", eyebrow: "Questions fréquentes", title: "Préparer votre séjour", intro: "Les réponses aux questions les plus fréquentes avant votre arrivée aux Manades.", description: "FAQ du Camping Les Manades à Arles : réservation, arrivée, hébergements, équipements et règles.", sections: [] },
  { slug: "tarifs", eyebrow: "Saison 2027", title: "Tarifs & conditions", intro: "Les tarifs affichés ci-dessous reprennent la grille 2027 consultée sur le site. Ils restent à confirmer par l'établissement avant engagement.", description: "Grille tarifaire 2027 du Camping Les Manades à Arles.", sections: [
    { title: "Mobil-homes — prix par semaine", body: "Confort : 450 € / 550 € / 850 €. Premium : 550 € / 650 € / 950 €. Prestige : 750 € / 900 € / 1 200 €. Famille : 700 € / 800 € / 1 200 €. Ordre des montants : basse, moyenne et haute saison. Les courts séjours et conditions dépendent de la gamme et du moteur de réservation." },
    { title: "Emplacements — prix par nuit", body: "Forfait 2 personnes avec installation, véhicule et électricité : 25 € en basse saison, 25 € en moyenne saison, 35 € en haute saison. Personne supplémentaire : 10 €/nuit, maximum annoncé de 6 personnes par emplacement." },
    { title: "Conditions publiées", body: "Acompte de 30 % à la réservation ; solde un mois avant l'arrivée ; réservation à moins de 30 jours réglée intégralement ; minimum de deux nuits en basse et moyenne saison en ligne ; taxe de séjour en supplément ; caution locatif de 500 € ; arrivée après 19h : +10 €/heure. Le montant des frais de dossier diverge entre FAQ (15 €) et tarifs (5 €) : il n'est pas repris ici." }
  ] },
  { slug: "plan-du-camping", eyebrow: "Se repérer", title: "Le plan du camping", intro: "Retrouvez les principaux espaces et équipements des Manades.", description: "Plan du Camping Les Manades à Arles.", sections: [
    { title: "Le plan officiel", body: "Le plan illustré de l'établissement est disponible sur le site actuel, mais n'était pas présent dans le dépôt et son fichier source ne peut être repris sans autorisation. Demandez le plan haute définition au camping avant de le publier ici." },
    { title: "Repères utiles", body: "Le site indique que l'accueil et l'aire de service se trouvent à l'entrée, que les hébergements sont répartis sur le site, et que les blocs sanitaires desservent les emplacements. L'espace aquatique est présenté au cœur du camping." }
  ] },
  { slug: "reservation", eyebrow: "Réservation officielle", title: "Réservez votre séjour", intro: "Consultez les disponibilités et finalisez votre réservation sur la plateforme officielle du camping.", description: "Réserver un séjour au Camping Les Manades via Secureholiday.", sections: [
    { title: "Une réservation sécurisée chez notre partenaire", body: "Le Camping Les Manades utilise Secureholiday pour les réservations. Le choix des dates, des hébergements, les disponibilités et le paiement sont gérés directement par cette plateforme externe. Aucune disponibilité n'est simulée sur ce site." }
  ] },
  { slug: "balades-a-velo", eyebrow: "Au départ du camping", title: "Six idées de balades à vélo", intro: "Petites routes, pistes et paysages de Provence : découvrez les itinéraires présentés par le camping.", description: "Balades à vélo depuis le Camping Les Manades, autour d'Arles et de la Camargue.", sections: [
    { title: "Balades courtes", body: "Abbaye de Montmajour : 12 km aller-retour, environ 1h30, facile. Arles antique : environ 15 km, 2h, facile. Étang des Aulnes et Crau : 28 km, environ 3h, facile." },
    { title: "Grandes randonnées", body: "Voie verte vers Tarascon : environ 30 km aller-retour. Camargue sauvage vers les Saintes-Maries-de-la-Mer : environ 55 km, journée entière, modéré. Alpilles, Montmajour, Fontvieille et Les Baux : environ 48 km, journée, modéré. Tracés, état des pistes, accès et tarifs des sites sont à vérifier avant le départ." }
  ] },
  { slug: "devenir-proprietaire", eyebrow: "Résidence secondaire", title: "Devenir propriétaire aux Manades", intro: "Le camping présente une offre d'acquisition de mobil-home et une possibilité de sous-location sous conditions.", description: "Demande d'informations pour devenir propriétaire d'un mobil-home au Camping Les Manades.", sections: [
    { title: "Une offre à étudier avec l'équipe", body: "Les budgets indicatifs publiés sur le site sont de 40 000 à 50 000 € pour deux chambres et de 55 000 à 80 000 € pour trois chambres. Ils peuvent varier selon le modèle. La sous-location est annoncée sous conditions : aucune rentabilité n'est garantie." },
    { title: "Votre projet", body: "Utilisez le formulaire pour décrire votre projet. Les informations sont transmises à l'équipe uniquement si l'envoi serveur est configuré." }
  ] },
  { slug: "cgv", eyebrow: "Informations contractuelles", title: "Conditions générales de vente", intro: "Les règles de réservation, de paiement et de séjour doivent être consultées avant toute réservation.", description: "Conditions générales de vente du Camping Les Manades.", sections: [
    { title: "Prestations", body: "Les emplacements nus concernent les tentes, caravanes et camping-cars. Les hébergements locatifs incluent les personnes dans la limite de leur capacité, ainsi que l'eau, le gaz, l'électricité et l'accès aux infrastructures selon les conditions du camping." },
    { title: "Règlement et réservation", body: "Le site indique un acompte de 30 % versé en ligne, puis un solde avant l'arrivée ou à l'accueil selon les modalités prévues. Toute réservation à moins de 30 jours doit être payée intégralement. Les réservations sont nominatives." },
    { title: "Annulation et responsabilité", body: "Les conditions détaillées opposables sont celles remises et acceptées lors de la réservation. Cette page de présentation ne remplace pas le document contractuel validé par l'exploitant." }
  ] },
  { slug: "mentions-legales", eyebrow: "Informations légales", title: "Mentions légales", intro: "Informations relatives à l'éditeur et au site du Camping Les Manades.", description: "Mentions légales du Camping Les Manades.", sections: [
    { title: "Éditeur", body: "Camping Les Manades, SAS. SIRET 80325669200051. 4585 Route de la Crau, 13280 Arles, France. Téléphone : 04 90 96 25 95. Email : contact@campinglesmanades.com." },
    { title: "Hébergement", body: "Le site actuel mentionne Hostinger International Ltd, 61 Lordou Vironos Street, 6023 Larnaca, Chypre. L'hébergeur de la nouvelle version devra être renseigné lors du déploiement." },
    { title: "Propriété intellectuelle et données", body: "Les textes, images, logos et médias du site sont protégés. Leur reproduction nécessite l'autorisation écrite de leurs ayants droit. Pour les demandes relatives aux données personnelles, contactez contact@campinglesmanades.com. Les informations relatives au responsable de traitement, à la durée de conservation et aux sous-traitants doivent être validées avant mise en production." }
  ] }
];

export const faqItems: FAQItem[] = [
  { category: "Réservation", question: "Comment réserver un hébergement ou un emplacement ?", answer: "Les réservations en ligne pour la saison 2027 sont annoncées ouvertes. Le site indique que les réservations sont réalisées sur Secureholiday ; le téléphone et l'email ne valident pas une réservation." },
  { category: "Réservation", question: "Quel acompte est demandé ?", answer: "Un acompte de 30 % est annoncé. Le solde est dû un mois avant l'arrivée ; les réservations à moins de 30 jours doivent être réglées intégralement." },
  { category: "Réservation", question: "Y a-t-il une durée minimum ?", answer: "Deux nuits minimum sont annoncées en basse et moyenne saison pour les réservations en ligne." },
  { category: "Réservation", question: "Quels frais de dossier s'appliquent ?", answer: "Les pages consultées ne sont pas cohérentes : la FAQ affiche 15 € et la grille tarifaire 5 €. Faites confirmer le montant par le camping avant de réserver." },
  { category: "Séjour & arrivée", question: "Quels sont les horaires d'accueil ?", answer: "Tous les jours, de 8h à 12h et de 14h à 19h, selon les informations publiées pour 2027." },
  { category: "Séjour & arrivée", question: "À quelle heure arriver et repartir ?", answer: "Arrivée à partir de 15h. Départ avant 10h pour les mobil-homes et avant 12h pour les emplacements nus." },
  { category: "Séjour & arrivée", question: "Une arrivée tardive est-elle possible ?", answer: "Le site annonce un supplément de 10 € par heure après 19h et demande de prévenir le camping à l'avance." },
  { category: "Hébergements", question: "Quelles gammes de mobil-homes sont proposées ?", answer: "Confort, Premium, Prestige avec jacuzzi privatif et Famille avec trois chambres. La capacité et l'aménagement du Prestige doivent être confirmés auprès du camping." },
  { category: "Hébergements", question: "Que faut-il apporter ?", answer: "Le site précise que les draps, serviettes, linge de maison et produits d'entretien ne sont pas fournis dans les locations. Vaisselle, mobilier de jardin, oreillers et couettes sont annoncés inclus." },
  { category: "Équipements", question: "Combien de piscines y a-t-il ?", answer: "Trois piscines, dont une chauffée, ainsi que des toboggans et des transats sont annoncés. L'espace aquatique ouvre à partir de mai et n'est pas surveillé : les enfants restent sous la responsabilité de leurs parents." },
  { category: "Équipements", question: "Le bar et le restaurant sont-ils ouverts toute la saison ?", answer: "Le site indique une ouverture à partir du mois de mai. Les dates précises sont à confirmer auprès de l'établissement." },
  { category: "Équipements", question: "L'aire de service est-elle accessible ?", answer: "L'aire camping-car est annoncée en accès autonome 24h/24 et 7j/7, toute l'année." },
  { category: "Règles & animaux", question: "Les caravanes double essieu sont-elles admises ?", answer: "Non, le site indique que les caravanes double essieu ne sont pas admises." },
  { category: "Règles & animaux", question: "Les animaux sont-ils acceptés ?", answer: "La grille tarifaire 2027 indique des animaux tenus en laisse, avec carnet de vaccination, maximum 10 kg et un par emplacement. Confirmez les conditions pour les hébergements locatifs." },
  { category: "Règles & animaux", question: "Une caution est-elle demandée ?", answer: "Une caution de 500 € est annoncée pour les hébergements locatifs, restituée en fin de séjour ou au plus tard sous huitaine après le départ." }
];

export const priceRows = [
  { name: "Confort", people: "4 personnes", low: "450 €", mid: "550 €", high: "850 €" },
  { name: "Premium", people: "4 personnes", low: "550 €", mid: "650 €", high: "950 €" },
  { name: "Prestige", people: "Capacité à confirmer", low: "750 €", mid: "900 €", high: "1 200 €" },
  { name: "Famille", people: "6 personnes", low: "700 €", mid: "800 €", high: "1 200 €" }
];