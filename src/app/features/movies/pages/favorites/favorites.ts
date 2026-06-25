import { Component, inject } from '@angular/core';
import { MovieService } from '../../../../core/services/movie.service';
import { MovieCard } from "../../../../shared/components/movie-card/movie-card";

@Component({
  selector: 'app-favorites',
  imports: [MovieCard],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css',
})
export class Favorites {

  protected movieService = inject(MovieService)

  favorites = this.movieService.favorites()
}
