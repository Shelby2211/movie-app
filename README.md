# 🎬 Movie App

Une application web moderne de cinéma, construite en **HTML5, CSS3 et JavaScript ES6+ purs** (aucun framework), avec un design premium inspiré de **Netflix** et **Spotify**.

![License](https://img.shields.io/badge/license-MIT-1DB954)
![No Framework](https://img.shields.io/badge/framework-none-E50914)
![Responsive](https://img.shields.io/badge/responsive-yes-1DB954)

## ✨ Présentation

Movie App permet d'explorer un catalogue de films, de les rechercher instantanément, de les filtrer par genre, de les trier, et de consulter leur fiche détaillée dans une fenêtre modale élégante. L'application fonctionne avec l'API **TMDB** si une clé est configurée, et bascule automatiquement sur un jeu de données JSON local en cas d'absence de clé ou d'erreur réseau.

## 🚀 Fonctionnalités

- 🔍 Recherche instantanée, insensible à la casse et aux accents (avec *debounce*)
- 🕘 Historique de recherche (LocalStorage)
- 🎭 Filtrage par genre
- ↕️ Tri : Titre A–Z / Z–A, date (récents/anciens), meilleure note
- 🃏 Cartes de films animées avec affiche, note, durée, genres et description tronquée
- 🪟 Fenêtre modale de détail (affiche HD, synopsis complet, votes, popularité, langue)
- ⌨️ Fermeture de la modale via `ESC`, clic extérieur ou bouton `X`
- ⭐ Favoris persistants (LocalStorage)
- 🔝 Bouton « Retour en haut »
- 🔔 Notifications toast (succès / erreur)
- 💀 Skeleton loader pendant le chargement
- 📄 Pagination « Charger plus »
- ♻️ Fallback automatique sur `data/movies.json` si l'API est indisponible
- 📱 Design 100 % responsive (Mobile First)
- ♿ Accessible (ARIA, navigation clavier, focus visible, contrastes WCAG)

## 🖼️ Aperçu

> Ajoutez vos captures d'écran dans `assets/images/` puis référencez-les ici :
>
> `assets/images/screenshot-home.png`
> `assets/images/screenshot-modal.png`
> `assets/images/screenshot-mobile.png`

## 🛠️ Technologies

| Technologie | Usage |
|---|---|
| HTML5 | Structure sémantique |
| CSS3 (Variables, Flexbox, Grid) | Design system & mise en page |
| JavaScript ES6+ (Modules) | Logique applicative |
| Font Awesome | Icônes |
| Google Fonts (Inter, Poppins) | Typographie |
| TMDB API | Source de données (optionnelle) |

Aucune dépendance de build n'est requise : le projet fonctionne nativement dans le navigateur.

## 📦 Installation

```bash
git clone https://github.com/your-username/movie-app.git
cd movie-app
```

Aucune installation `npm` n'est obligatoire. Pour servir le projet localement (recommandé pour le bon fonctionnement des modules ES6 et de `fetch`), deux options :

```bash
# Option 1 — via npx (aucune installation globale requise)
npx serve .

# Option 2 — avec live-server (rechargement automatique)
npx live-server --port=5500
```

Puis ouvrez `http://localhost:5500` (ou le port indiqué) dans votre navigateur.

> ⚠️ Ouvrir directement `index.html` via `file://` peut bloquer les modules ES6 et les appels `fetch` selon le navigateur. Privilégiez un serveur local.

## ⚙️ Configuration

Pour utiliser l'API TMDB en direct (au lieu du fallback local) :

1. Créez un compte sur [themoviedb.org](https://www.themoviedb.org/) et générez une clé API.
2. Ouvrez `js/config.js`.
3. Renseignez votre clé :

```js
export const CONFIG = {
  TMDB_API_KEY: 'votre_cle_api_ici',
  // ...
};
```

Sans clé renseignée, l'application charge automatiquement `data/movies.json`.

## ▶️ Utilisation

- Tapez dans la barre de recherche pour filtrer les films en temps réel.
- Utilisez le menu déroulant **Genre** pour affiner les résultats.
- Utilisez le menu **Tri** pour réorganiser le catalogue.
- Cliquez sur **Reset** pour réinitialiser tous les filtres.
- Cliquez sur **Voir plus** pour ouvrir la fiche détaillée d'un film.
- Cliquez sur le cœur pour ajouter/retirer un film de vos favoris.
- Cliquez sur **Charger plus de films** pour afficher la page suivante.

## 🗂️ Structure du projet

```
movie-app/
├── index.html
├── README.md
├── SPECIFICATION.md
├── package.json
├── .gitignore
├── assets/
│   ├── images/
│   ├── icons/
│   └── posters/
├── css/
│   ├── variables.css
│   ├── reset.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   ├── utilities.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── api.js
│   ├── data.js
│   ├── ui.js
│   ├── filters.js
│   ├── search.js
│   ├── loader.js
│   ├── modal.js
│   ├── utils.js
│   └── config.js
└── data/
    └── movies.json
```

## 🌐 API utilisée

[The Movie Database (TMDB)](https://www.themoviedb.org/documentation/api) — endpoint `GET /movie/popular`. En l'absence de clé API ou en cas d'échec réseau, l'application utilise automatiquement le fichier `data/movies.json` comme source de données de secours.

## 🚢 Déploiement

Le projet est statique et peut être déployé sur :

- **GitHub Pages** : activez Pages sur la branche `main`, dossier racine.
- **Netlify** / **Vercel** : importez le dépôt, aucune commande de build nécessaire.
- Tout hébergement statique (S3, Surge, etc.).

## 👤 Auteur

Développé par **Votre Nom**.

## 📄 Licence

Distribué sous licence **MIT**. Voir les détails dans le code source.

## 🗺️ Roadmap

- [ ] Authentification utilisateur et synchronisation des favoris en ligne
- [ ] Mode liste / grille basculable
- [ ] Filtrage multi-genres
- [ ] Internationalisation (FR/EN)
- [ ] Bandes-annonces intégrées (TMDB Videos)
- [ ] Mode hors-ligne (PWA)

## 🤝 Contributions

Les contributions sont les bienvenues ! Pour proposer une amélioration :

1. Forkez le projet
2. Créez une branche (`git checkout -b feature/ma-fonctionnalite`)
3. Commitez vos changements (`git commit -m 'Ajout de ma fonctionnalité'`)
4. Poussez la branche (`git push origin feature/ma-fonctionnalite`)
5. Ouvrez une Pull Request
