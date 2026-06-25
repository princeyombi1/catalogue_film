import { Routes } from '@angular/router';
import { Home } from './features/movies/pages/home/home';
import { SearchResults } from './features/movies/pages/search-results/search-results';
import { MovieDetails } from './features/movies/pages/movie-details/movie-details';
import { Favorites } from './features/movies/pages/favorites/favorites';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'search',
        component: SearchResults
    },
    {
        path: 'movie/:id',
        component: MovieDetails
    },
    {
        path: 'favorites',
        component: Favorites
    },
];
