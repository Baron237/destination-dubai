# Nouveau site A.G.S SARL (aliglobalservice.com)

Site statique, sans dépendance : HTML + `css/style.css` + `js/main.js`.
Pour le mettre en ligne, envoyez **tout le contenu de ce dossier `ags/`** à la racine
de l'hébergement (Hostinger : Gestionnaire de fichiers → `public_html`).

## Pages
| Fichier | Contenu |
|---|---|
| `index.html` | Accueil : manifeste, 4 métiers, pont Douala ↔ Dubaï, méthode, avis, bulletin des arrivages |
| `nettoyage.html` | Offres d'entretien, engagements, devis WhatsApp interactif, FAQ |
| `sourcing.html` | Catégories, parcours d'une commande, calculateur de délais, règles, demande de sourcing |
| `voyages.html` | Billets (350 € / 220 €), destinations, services, demande de voyage, FAQ |
| `la-maison.html` | Qui sommes-nous, valeurs, siège |
| `contact.html` | Coordonnées, plan, formulaire unique (WhatsApp ou e-mail) |
| `journal.html` + `article-*.html` | Blog avec 3 articles complets |

## À régler / vérifier avant la mise en ligne
- **Délais du calculateur** : fourchettes indicatives dans `js/main.js` (objet `ROUTES`). Ajustez-les à vos délais réels.
- **Règles et engagements** (pages Nettoyage et Sourcing) : ce sont des propositions de promesses clients, à garder seulement si vous les appliquez.
- **Photos** : les images actuelles sont des photos libres de droits (Unsplash, Pexels). Remplacez-les dès que possible par de vraies photos de vos équipes, de vos interventions et de vos arrivages, en gardant les mêmes noms de fichiers dans `img/`.
- **Numéro WhatsApp** : défini en haut de `js/main.js` (`WA_NUMBER`) et dans les liens `wa.me`.
