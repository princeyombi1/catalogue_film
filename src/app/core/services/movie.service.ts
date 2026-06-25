import { HttpClient } from "@angular/common/http";
import { effect, inject, Injectable, signal } from "@angular/core";
import { map, Observable } from "rxjs";
import { Movie } from "../models/movie.model";

interface OMDbSearchResponse {
  Search: Movie[]; // L'API renvoie le tableau dans cette propriété
  totalResults: string;
  Response: string;
}



@Injectable({
    providedIn: 'root'
})
export class MovieService{

    private http = inject(HttpClient);
    private readonly baseUrl = "https://www.omdbapi.com/";
    private readonly apiKey = "43ffa0a3";

    query = signal<string>('Inception');
    setQuery(query: string){
        this.query.set(query)
    }
    
    favorites = signal<Movie[]>(this.loadStorage());

    constructor(){
        effect(() => {
            localStorage.setItem('favorites', JSON.stringify(this.favorites()));
        });
    }

    addFavorites(movie: Movie){
        if (this.favorites().some(favorite => favorite.imdbID === movie.imdbID)) {
            return;
        }

        this.favorites.update(
            favorites => [...favorites, movie]
        );
    }

    removeFavorite(id: string){
        this.favorites.update(
            favorites => favorites.filter(
                favorite => favorite.imdbID !== id
            )
        )
    }

    loadStorage(): Movie[] {
        const saved = localStorage.getItem('favorites');
        return saved ? JSON.parse(saved) : [];
    }

    getTrendingMovies(): Observable<Movie[]>{
        const url = `${this.baseUrl}?s=avengers&type=movie&apikey=${this.apiKey}`
        return this.http.get<OMDbSearchResponse>(url).pipe(

            map(
                response => response.Search?.slice(0, 4) || []
            )
        )
    }

    getMoviesByCategory(category: string): Observable<Movie[]>{
        const url = `${this.baseUrl}?s=${category}&type=movie&apikey=${this.apiKey}`
        return this.http.get<OMDbSearchResponse>(url).pipe(
            map(response => response.Search?.slice(0, 4) || [])
        )
    }

    searchMovies(query: string, page: number = 1): Observable<{movies:Movie[], total:number}>{

        const url = `${this.baseUrl}?s=${query}&page=${page}&type=movie&apikey=${this.apiKey}`
        
        return this.http.get<OMDbSearchResponse>(url).pipe(
            map(response => ({
                movies: response.Search ?? [],
                total: response.totalResults ? parseInt(response.totalResults, 10) : 0
            }))
        )
    }

    getMoviebyID(id: string): Observable<Movie>{
        const url =`${this.baseUrl}?i=${id}&plot=full&apikey=${this.apiKey}`;

        return this.http.get<Movie>(url)
    }
    
}
