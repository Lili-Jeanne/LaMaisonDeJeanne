# La Maison de Jeanne — site vitrine (FR / EN / NL)

Site 100% HTML/CSS/JS statique, sans build ni dépendance. Il suffit d'ouvrir
les fichiers `.html` dans un navigateur, ou de déposer tout le dossier sur
n'importe quel hébergement statique (voir plus bas).

## Structure des fichiers

```
index.html      → page d'arrivée : choix de la langue (Français / Nederlands / English)
accueil.html    → site complet en français
home.html       → site complet en anglais
nl-home.html    → site complet en néerlandais
css/style.css   → toute la mise en forme (couleurs, typographies, mise en page)
js/script.js    → menu mobile, carrousel de la galerie, en-tête au scroll
images/         → vos photos + quelques visuels de substitution restants (voir ci-dessous)
fonts/          → polices Cormorant Garamond et Jost auto-hébergées (vos fichiers)
```

Les 3 langues sont 3 pages séparées (pas de traduction dynamique) : c'est le
choix le plus simple et le plus rapide à charger pour un site vitrine. Le
sélecteur de langue en haut de chaque page (FR / EN / NL) permet de passer de
l'une à l'autre à tout moment.

## Ce qu'il reste à compléter

### 1. Les photos et le logo

Bonne nouvelle : votre logo et toutes les photos que vous avez déposées dans
« Site web Lmj 2026 » sont maintenant intégrés (optimisés et redimensionnés
pour le web). Ce qui est en place :

| Fichier utilisé | Emplacement | Source |
|---|---|---|
| Logo (en-tête, page d'accueil, pied de page) | partout | `logo-lmdj.svg` |
| `hero-bg.jpg` | Grande photo de fond en haut du site | `maison-exterieur-principale.jpg` |
| `about-hosts.png` | Portrait rond d'Anne-Hélène et Eric | `proprietaires-lmj.png` |
| `logement-exterieur.jpg` | « Notre logement plus en détail » | `maison-exterieur-glycine.jpg` |
| `piscine.jpg` | Piscine | `piscine-maison-vue1.jpg` |
| `espace-enfants.jpg` | Espace enfants (jeux/toboggan/balançoires) | `jeux-exterieur.jpg` |
| `table-hote.jpg` | Photo de la table d'hôte | `jardin-table-repas.jpg` |
| `avis-bg.jpg` | Fond flouté de la section avis Google | `bouquet-fleurs.jpg` |
| `galerie-1` à `galerie-9.jpg` | Carrousel « Découvrez l'âme de la maison » | `salon`, `cabane-enfants`, `coin-bibliotheque`, `cuisine`, `chambre-parentale`, `salle-eau-douche`, `chambre-enfants-lits`, `terrasse-table`, `piscine-maison-vue2` |
| carte du Périgord | Section « Découvrez le Périgord » | votre `carte-perigord.svg`, intégrée telle quelle (texte inclus) |

Il reste seulement **un emplacement** encore en visuel de substitution (fond
coloré + légende « PHOTO À REMPLACER ») :

| Fichier | Emplacement |
|---|---|
| `region-blanc.jpg`, `region-noir.jpg`, `region-pourpre.jpg`, `region-vert.jpg` | Petites vignettes dans les 4 cartes régions du Périgord |

Je n'ai volontairement pas mis une photo de votre maison à cet endroit :
comme ces 4 cartes parlent de villes assez éloignées de chez vous (Sarlat,
Bergerac, Périgueux...), utiliser une photo du gîte ou du jardin y aurait été
trompeur. Si vous avez des photos de ces villes/région (ou si vous préférez
que j'y mette une photo de la maison quand même), déposez-les dans `images/`
en gardant exactement ces noms (l'image est de toute façon toujours recadrée
automatiquement en `object-fit: cover`).

Quelques photos supplémentaires (`chambre-enfants-lit-bebe.jpg`,
`salle-de-bain-vasque.jpg`, `petit-bassin-cabanon.jpg`) restent disponibles
dans votre dossier source mais ne sont pas utilisées sur le site, pour éviter
les redites avec des visuels très proches déjà en place — dites-le-moi si
vous voulez que j'en ajoute une à la galerie.

### 2. Les coordonnées de contact

Dans le pied de page de **chaque** fichier (`accueil.html`, `home.html`, `nl-home.html`),
cherchez `À compléter` (ou `To be completed` / `In te vullen`) et remplacez :

- l'email
- le téléphone
- l'adresse complète

Ce sont actuellement des espaces réservés clairement identifiés en couleur
terracotta pour que vous les repériez facilement.

Les boutons « Contactez-nous » du site pointent vers cette section (`#contact`
en bas de page). Si vous préférez un vrai formulaire de contact plutôt qu'un
simple email/téléphone, dites-le-moi : je peux l'ajouter (un formulaire HTML
statique nécessite un service tiers pour recevoir les messages, par exemple
Formspree ou Web3Forms, gratuits pour un petit volume).

### 3. Avis Google — comment faire

La maquette prévoyait un encart « Insertion des avis GOOGLE ». Google ne
propose pas de widget officiel gratuit à coller sur un site, donc concrètement
vous avez trois options, de la plus simple à la plus complète :

1. **Widget tiers gratuit/pas cher** (le plus simple) : des services comme
   *Elfsight*, *Trustindex* ou *EmbedSocial* se connectent à votre fiche
   Google Business Profile et génèrent un petit code à coller. Ils affichent
   vos vrais avis, se mettent à jour automatiquement, et ont une offre
   gratuite limitée (nombre d'avis affichés, mais suffisant pour un site
   vitrine).
2. **Sélection manuelle** : copier 3-4 avis représentatifs directement dans le
   HTML, avec le nom de l'auteur. C'est gratuit et rapide, mais ne se met pas
   à jour tout seul.
3. **Lien simple** : remplacer l'encart par un bouton « Voir nos avis sur
   Google » qui renvoie vers votre fiche Google Maps.

L'emplacement à modifier est la `<div class="reviews__placeholder">` dans
chaque fichier HTML (section juste après « Table d'hôte » / « Espace
enfants »).

### 4. Disponibilités et tarifs — comment faire

Là aussi la maquette laissait un encadré vide. Options courantes pour un
gîte :

1. **Widget d'un channel manager** (le plus pro si vous gérez déjà vos
   réservations avec un outil comme *Smoobu*, *Lodgify*, *Beds24* ou
   *Avantio*) : ces outils fournissent un code d'intégration (iframe) qui
   affiche calendrier + tarifs en direct, synchronisé avec vos autres
   plateformes (Airbnb, Booking...).
2. **Calendrier simple** : un Google Agenda partagé en lecture seule, intégré
   en iframe — gratuit, mais sans les tarifs.
3. **Solution la plus simple** : un tableau de tarifs saisonniers en HTML
   (que je peux coder directement si vous me donnez les tarifs) + un bouton
   « Vérifier la disponibilité » qui renvoie vers le formulaire de contact.

L'emplacement à modifier est la `<div class="availability">` (section
« Disponibilités et tarifs »), dans chaque fichier HTML.

## Comment mettre le site en ligne

Le site n'a besoin d'aucun serveur particulier (pas de PHP, pas de base de
données) : n'importe quel hébergement de fichiers statiques fonctionne.
Quelques options simples et gratuites/pas chères :

- **Netlify** ou **Vercel** : glisser-déposer le dossier sur leur interface,
  le site est en ligne en quelques secondes (idéal pour tester).
- **GitHub Pages** : gratuit, pratique si vous avez déjà un compte GitHub.
- **Hébergement mutualisé classique** (OVH, o2switch, Infomaniak...) : envoyer
  tout le dossier par FTP dans le répertoire du site.

Dans tous les cas, `index.html` doit rester à la racine (c'est la page qui
s'affiche par défaut sur la plupart des noms de domaine).

## Détails techniques

- Polices : *Cormorant Garamond* et *Jost*, auto-hébergées à partir de vos
  fichiers (`fonts/`) — aucune connexion internet requise pour qu'elles
  s'affichent correctement, contrairement à un chargement via Google Fonts.
- Couleurs reprises telles quelles de votre maquette Figma (variables tout en
  haut de `css/style.css`, faciles à ajuster si besoin).
- Le site est responsive (mobile / tablette / desktop) et le menu se
  transforme en menu « burger » sous 900px de large.
- Carte du Périgord : c'est votre fichier `carte-perigord.svg` d'origine,
  intégré directement dans chaque page (texte des villes inclus, net à
  n'importe quelle taille d'écran).
- Logo : c'est votre fichier `logo-lmdj.svg` d'origine, intégré directement
  dans chaque page (en-tête, page d'accueil, pied de page). Comme le fichier
  a une couleur fixe (crème), une version assombrie est générée en CSS pour
  qu'il reste lisible sur le pied de page à fond clair.
