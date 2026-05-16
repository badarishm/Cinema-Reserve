import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private apiUrl = 'http://localhost:5119/api/Movies';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  getMovies(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  addMovie(movie: any): Observable<any> {
    return this.http.post(this.apiUrl, movie, {
      headers: this.authService.authHeaders
    });
  }

  deleteMovie(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      headers: this.authService.authHeaders
    });
  }
}