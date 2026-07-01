# 📋 Spécification Fonctionnelle — Movie App

## 1. Objectif

Concevoir et développer une application web de cinéma permettant aux utilisateurs de découvrir, rechercher, filtrer et consulter des informations détaillées sur des films, dans une interface moderne, responsive et accessible, sans dépendre d'un framework JavaScript.

## 2. Contexte

Les plateformes de streaming (Netflix, Disney+, Spotify) ont posé un standard d'expérience utilisateur exigeant : navigation fluide, visuels riches, recherche instantanée et design sombre premium. Movie App reproduit ces standards à l'aide de technologies web natives (HTML5, CSS3, JavaScript ES6+), démontrant qu'une expérience de qualité ne nécessite pas nécessairement un framework lourd.

## 3. Public cible

- Cinéphiles souhaitant explorer un catalogue de films.
- Développeurs souhaitant un exemple de référence d'architecture JavaScript vanilla modulaire.
- Recruteurs / évaluateurs techniques examinant la qualité du code front-end.

## 4. User Stories

| # | En tant que… | Je veux… | Afin de… |
|---|---|---|---|
| US01 | Visiteur | voir une bannière d'accueil attractive | comprendre immédiatement le but de l'application |
| US02 | Visiteur | rechercher un film par son titre | trouver rapidement un film précis |
| US03 | Visiteur | filtrer les films par genre | affiner ma recherche selon mes goûts |
| US04 | Visiteur | trier les films (titre, date, note) | organiser le catalogue selon mes préférences |
| US05 | Visiteur | consulter les détails complets d'un film | prendre une décision avant de le regarder |
| US06 | Visiteur | ajouter un film à mes favoris | le retrouver facilement plus tard |
| US07 | Visiteur | voir un historique de mes recherches | gagner du temps lors de recherches répétées |
| US08 | Visiteur | naviguer au clavier | utiliser l'application sans souris |
| US09 | Visiteur | être informé en cas d'erreur réseau | comprendre pourquoi les données ne s'affichent pas |
| US10 | Visiteur mobile | utiliser l'application sur smartphone | profiter de la même expérience sur tout appareil |

## 5. Fonctionnalités

### 5.1 Fonctionnalités principales
- Affichage d'un catalogue de films sous forme de cartes.
- Recherche instantanée (debounce 350ms), insensible à la casse et aux accents.
- Filtrage par genre unique via menu déroulant.
- Tri par titre (A–Z / Z–A), date (récents/anciens), note décroissante.
- Réinitialisation globale des filtres (bouton Reset).
- Pagination par chargement progressif (« Charger plus »).
- Fenêtre modale de détail accessible (focus management, ESC, clic extérieur).

### 5.2 Fonctionnalités bonus
- Favoris persistants via `localStorage`.
- Historique de recherche (6 dernières requêtes, dédupliquées).
- Notifications toast pour les actions utilisateur (ajout favoris, reset, erreurs).
- Bouton « Retour en haut » apparaissant après défilement.
- Skeleton loader pendant le chargement initial et le chargement de page.

## 6. Exigences fonctionnelles

| ID | Exigence |
|---|---|
| EF01 | Le système doit charger les données depuis TMDB si une clé API est configurée. |
| EF02 | En l'absence de clé API ou en cas d'erreur, le système doit utiliser `data/movies.json`. |
| EF03 | La recherche doit filtrer les résultats sans rechargement de page. |
| EF04 | Les filtres genre/tri doivent pouvoir être combinés avec la recherche. |
| EF05 | Un message « Aucun résultat » doit s'afficher si aucun film ne correspond aux critères. |
| EF06 | Les favoris doivent persister après fermeture du navigateur. |
| EF07 | La modale doit être fermable par 3 méthodes distinctes (ESC, clic extérieur, bouton X). |

## 7. Exigences techniques

| ID | Exigence |
|---|---|
| ET01 | Aucun framework JavaScript (Vanilla JS ES6+ avec modules). |
| ET02 | CSS organisé en fichiers thématiques avec variables CSS centralisées. |
| ET03 | Images chargées en *lazy loading* (`loading="lazy"`). |
| ET04 | Recherche optimisée par *debounce*. |
| ET05 | Code conforme aux bonnes pratiques d'accessibilité (ARIA, contrastes WCAG AA). |
| ET06 | Design Mobile First avec breakpoints à 480px, 768px, 1024px, 1440px. |
| ET07 | Aucune dépendance de build (le projet s'exécute nativement dans un navigateur moderne). |

## 8. Architecture

L'architecture suit une séparation claire des responsabilités :

- **`config.js`** : constantes globales (clé API, pagination, délais).
- **`data.js`** : référentiel de genres et normalisation des objets film.
- **`api.js`** : accès aux données (TMDB ou fallback local), construction des URLs d'images.
- **`search.js`** : logique de recherche textuelle et historique.
- **`filters.js`** : logique de filtrage par genre et de tri.
- **`ui.js`** : génération du DOM (cartes, toasts, états vides/erreurs).
- **`modal.js`** : gestion de la fenêtre modale (ouverture, fermeture, focus).
- **`loader.js`** : gestion du loader plein écran et des skeletons.
- **`utils.js`** : fonctions utilitaires génériques (debounce, formatage, stockage).
- **`app.js`** : point d'entrée, état applicatif et liaison des événements.

Cette architecture modulaire (ES Modules) facilite la maintenance, les tests et l'évolution du projet sans nécessiter de framework.

## 9. Flux utilisateur (parcours type)

1. L'utilisateur arrive sur la page d'accueil ; un loader s'affiche pendant le chargement des données.
2. Les skeletons disparaissent au profit des cartes de films réelles.
3. L'utilisateur tape une recherche, sélectionne un genre, ou choisit un tri : la grille se met à jour instantanément.
4. L'utilisateur clique sur « Voir plus » : une modale s'ouvre avec les détails complets du film.
5. L'utilisateur ferme la modale (ESC, clic extérieur, ou bouton X) et reprend sa navigation.
6. L'utilisateur peut ajouter des films à ses favoris, qui seront conservés lors de sa prochaine visite.

## 10. Description de l'interface

- **Header** : sticky, glassmorphism, logo, barre de recherche, filtres, bouton reset.
- **Hero** : bannière plein écran avec overlay sombre, titre, sous-titre, CTA « Découvrir ».
- **Catalogue** : grille responsive de cartes (2 à 5 colonnes selon la largeur d'écran).
- **Carte film** : affiche, badge note, bouton favori, titre, métadonnées, genres, description tronquée, bouton « Voir plus ».
- **Modale** : affiche HD en bannière, titre, métadonnées complètes, synopsis intégral, bouton de fermeture.
- **Footer** : mentions légales, crédit TMDB.

## 11. Contraintes

- Compatibilité avec les navigateurs modernes supportant les modules ES6 (`<script type="module">`).
- Aucune base de données serveur : persistance limitée au `localStorage` du navigateur.
- Dépendance optionnelle à une connexion internet pour TMDB et les polices/icônes CDN (fallback local disponible pour les données).

## 12. Critères d'acceptation

- ✅ L'application s'affiche correctement sur les résolutions 360px à 1920px.
- ✅ La recherche renvoie des résultats cohérents en moins de 500ms après la frappe (debounce inclus).
- ✅ La navigation au clavier (Tab, Shift+Tab, Entrée, Échap) permet d'utiliser toutes les fonctionnalités.
- ✅ Aucune erreur dans la console lors d'une utilisation normale.
- ✅ Le fallback local s'active automatiquement si TMDB est inaccessible.
- ✅ Les favoris persistent après un rechargement de la page.

## 13. Évolutions futures

- Authentification et synchronisation cloud des favoris.
- Système de notation et commentaires utilisateurs.
- Intégration de bandes-annonces (TMDB Videos API).
- Support multilingue (FR/EN/ES).
- Transformation en Progressive Web App (mode hors-ligne, installation).
