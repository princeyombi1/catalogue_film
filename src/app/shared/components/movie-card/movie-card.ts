import { Component, input } from '@angular/core';
import { Movie } from '../../../core/models/movie.model';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
})
export class MovieCard {

  public movie = input.required<Movie>();
}
