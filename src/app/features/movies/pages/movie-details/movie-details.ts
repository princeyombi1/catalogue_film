import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../../../core/services/movie.service';
import { switchMap } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-movie-details',
  imports: [
    AsyncPipe
  ],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.css',
})
export class MovieDetails {

  private route = inject(ActivatedRoute);
  protected movieService = inject(MovieService)

  movie$ = this.route.paramMap.pipe(
    switchMap(
      params => {
        const id = params.get('id')!

        return this.movieService.getMoviebyID(id)
      }
    )
  )


}
