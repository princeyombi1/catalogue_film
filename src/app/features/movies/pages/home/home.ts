import { Component, inject } from '@angular/core';
import { SearchBar } from "../../../../shared/components/search-bar/search-bar";
import { MovieCard } from "../../../../shared/components/movie-card/movie-card";
import { MovieService } from '../../../../core/services/movie.service';
import { map, Observable, Subject, switchMap } from 'rxjs';
import { Movie } from '../../../../core/models/movie.model';
import { AsyncPipe, LowerCasePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [SearchBar, MovieCard, AsyncPipe, UpperCasePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  movieService = inject(MovieService)

  protected movies$: Observable<Movie[]> = this.movieService.getTrendingMovies();

  private selectedcategory$ = new Subject<string>();
  protected moviesByCategory$: Observable<Movie[]> = this.selectedcategory$.pipe(

    switchMap(
      category => this.movieService.getMoviesByCategory(category)
    )
  )


  categories = [
    'action',
    'adventure',
    'drama',
    'comedy',
    'sci-fi',
    'fantasy'
  ];

  getMoviesBycategory(category: string){
    this.selectedcategory$.next(category)
  }
}
