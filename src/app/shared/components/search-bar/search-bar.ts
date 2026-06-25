import { Component, inject, output, signal } from '@angular/core';
import { MovieService } from '../../../core/services/movie.service';
import { BehaviorSubject, combineLatest, map, Subject, switchMap, tap } from 'rxjs';
import { FormBuilder, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {

  protected movieService = inject(MovieService);
  private fb = inject(FormBuilder)

  form = this.fb.group({
    query: ['']
  })

  submit(): void{
    const query = this.form.value.query?.trim();
    if(!query) return;

    this.movieService.setQuery(query)
  }
}
