import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class ShowtimeService {

  private apiUrl = 'http://localhost:5119/api/Showtimes';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  getShowtimes(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  addShowtime(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data, {
      headers: this.authService.authHeaders
    });
  }
}