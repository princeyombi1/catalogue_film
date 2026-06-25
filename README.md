# CatalogueFilms

CatalogueFilms est une application Angular qui permet de parcourir un catalogue de films, de rechercher un film, d’afficher ses détails et de sauvegarder des favoris.

## Fonctionnalités

- Recherche de films par titre via l’API OMDb
- Résultats paginés dans la page de recherche
- Présentation de films tendances sur la page d’accueil
- Filtrage de films par catégories prédéfinies
- Page de détails pour chaque film sélectionné
- Ajout et suppression de films dans la liste des favoris
- Sauvegarde persistante des favoris dans `localStorage`
- Navigation client entre les pages principales
- Composants réutilisables pour la barre de recherche, les cartes de film, la navigation et le pied de page

## Pages

- `/` : Accueil avec bannière, films tendances et exploration par catégorie
- `/search` : Résultats de recherche avec pagination
- `/movie/:id` : Détails du film et actions sur les favoris
- `/favorites` : Liste des films ajoutés aux favoris

## Architecture de l’application

- `src/app/app.ts` : composant racine de l’application
- `src/app/app.routes.ts` : routes de l’application
- `src/app/core/services/movie.service.ts` : service de récupération des données OMDb et gestion des favoris
- `src/app/core/models/movie.model.ts` : interface de données du film
- `src/app/features/movies/pages/` : pages principales du module films
- `src/app/shared/components/` : composants partagés et réutilisables

## Composants clés

- `SearchBar` : formulaire de recherche qui met à jour la requête de recherche
- `MovieCard` : affiche l’affiche, le titre et l’année du film, avec lien vers la page de détails
- `Navbar` : barre de navigation avec liens vers les pages principales
- `Footer` : pied de page global

## Service de films

Le service `MovieService` utilise l’API OMDb avec les méthodes suivantes :

- `getTrendingMovies()` : charge des films tendances prédéfinis
- `getMoviesByCategory(category)` : charge des films selon une catégorie
- `searchMovies(query, page)` : recherche des films paginés
- `getMoviebyID(id)` : récupère les détails d’un film par son identifiant IMDb
- `addFavorites(movie)` : ajoute un film aux favoris
- `removeFavorite(id)` : retire un film des favoris
- `favorites` : signal stockant la liste des films favoris

## Installation

```bash
npm install
```

## Démarrage

```bash
npm start
```

Puis ouvrir `http://localhost:4200` dans votre navigateur.

## Scripts utiles

- `npm start` : démarre l’application en mode développement
- `npm run build` : construit l’application pour la production
- `npm test` : exécute les tests unitaires

## Notes importantes

- Les favoris sont persistés dans le navigateur via `localStorage`.
- La clé API OMDb est définie dans `src/app/core/services/movie.service.ts`.
- Le projet utilise Angular 21, RxJS, Tailwind CSS et DaisyUI.
