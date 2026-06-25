import { Component, computed, effect, inject, signal } from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable, switchMap, tap } from 'rxjs';
import { MovieService } from '../../../../core/services/movie.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SearchBar } from "../../../../shared/components/search-bar/search-bar";
import { AsyncPipe } from '@angular/common';
import { MovieCard } from "../../../../shared/components/movie-card/movie-card";
import { toObservable } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-search-results',
  imports: [
    ReactiveFormsModule,
    SearchBar,
    AsyncPipe,
    MovieCard
],
  templateUrl: './search-results.html',
  styleUrl: './search-results.css',
})
export class SearchResults {
  protected movieService = inject(MovieService)
  currentPage = signal(1)
  totalResults = signal(0)
  query$ = toObservable(this.movieService.query)
  page$ = toObservable(this.currentPage)

  movieData$ = combineLatest([
    this.query$,
    this.page$
  ]).pipe(
    switchMap(
      ([query, page]) => (
        this.movieService.searchMovies(query, page)
      )
    ),
    tap(
      response => {
        this.totalResults.set(response.total)
      }
    )
  )

  totalPage = computed(()=> Math.ceil(this.totalResults() / 10))


  changePage(page: number){
    if(page <1) return;
    if(page > this.totalPage()) return;

    this.currentPage.set(page)

     window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  pages = computed(()=>{
    const total = this.totalPage()

    return Array.from(
      {length: total},
      (_, i) => i+1
    )
  })

}



