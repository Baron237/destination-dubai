# Nouveau site A.G.S SARL (aliglobalservice.com)

Site statique : HTML + `css/style.css` + `js/main.js` (+ `js/vendor/lenis.min.js`, défilement fluide, licence MIT, inclus dans le dossier).
Pour le mettre en ligne, envoyez **tout le contenu de ce dossier `ags/`** à la racine
de l'h## Pages
| Fichier | Contenu |
|---|---|
| `index.html` | Accueil : vidéo, 5 pôles, carte des routes AGS, sourcing dans 5 pays, colis AGS, visas, méthode, avis |
| `visas.html` | Assistance visa : destinations, accompagnement avant / pendant / après, suivi en 6 étapes, liste de pièces à cocher, évaluation, FAQ |
| `visa-canada.html` · `visa-europe.html` · `visa-chine.html` | Une page par destination : types de visa, prise en charge, liste de pièces, demande, FAQ |
| `sourcing.html` | Émirats, Chine, Inde, Pakistan, Turquie (+ Cameroun) : carte, règles, parcours, calculateur de délais, demande |
| `voyages.html` | Billets (350 € / 220 € / long-courrier sur devis), destinations dont Omra, services, FAQ |
| `nettoyage.html` | Offres d'entretien, engagements, devis WhatsApp interactif, FAQ |
| `la-maison.html` | Qui sommes-nous, valeurs, siège |
| `contact.html` | Coordonnées, plan, formulaire unique (WhatsApp ou e-mail) |
| `journal.html` + `article-*.html` | Blog avec 4 articles complets |
| `mentions-legales.html` · `confidentialite.html` · `conditions.html` | Pages légales (à compléter, voir ci-dessous) |

journal.html` + `article-*.html` | Blog avec 3 articles complets |

## À régler / vérifier avant la mise en ligne
- **Pages légales** : compléter les passages surlignés en jaune (RCCM, NIU, capital, gérant, hébergeur, durée de conservation, délai de réclamation, politique de remboursement), puis faire relire par un juriste.
- **Canada** : AGS n'étant pas représentant autorisé, le site ne propose que l'organisation (pièces, traductions, rendez-vous, billets) et l'orientation vers un consultant réglementé ou un avocat. Ne pas proposer de remplir les formulaires IRCC contre paiement.
- **Horaires** : `js/main.js` (`OPEN_H`, `CLOSE_H`, `OPEN_DAYS`, `HOLIDAYS`). Par défaut lundi–samedi 8h–18h ; ajoutez chaque année les fêtes religieuses à date variable.
- **Équipe** : `la-maison.html` (section `#equipe`) et l'accueil. Ajoutez les prénoms et fonctions dans les légendes (`<figcaption>`).
- **Visas** : les listes de pièces (`js/main.js`, objet `VISAS`) sont indicatives. Vérifiez-les avec les exigences en vigueur de chaque consulat. Le site ne promet jamais l'obtention d'un visa : gardez cette règle.
- **Images AGS** : `img/ags-carton.jpg` et `img/ags-colis.jpg` sont des montages (logo appliqué sur des photos libres). Remplacez-les par de vraies photos de vos cartons et étiquettes dès que possible.
- **Délais du calculateur** : fourchettes indicatives dans `js/main.js` (objet `ROUTES`). Ajustez-les à vos délais réels.
- **Règles et engagements** (pages Nettoyage et Sourcing) : ce sont des propositions de promesses clients, à garder seulement si vous les appliquez.
- **Photos** : les photos de l'équipe (`img/equipe-*.webp`) sont les vôtres ; les autres sont des photos libres de droits (Unsplash, Pexels). Les images du site sont au format WebP (plus léger) : pour en remplacer une, gardez le même nom avec l'extension `.webp`. Les aperçus pour les réseaux sociaux sont dans `img/og/` (JPEG).
- **Numéro WhatsApp** : défini en haut de `js/main.js` (`WA_NUMBER`) et dans les liens `wa.me`.
