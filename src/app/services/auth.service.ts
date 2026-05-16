import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:5119/api/Auth';
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;
  private roleSubject = new BehaviorSubject<string | null>(null);
  public role$ = this.roleSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    const stored = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<any>(stored ? JSON.parse(stored) : null);
    this.currentUser = this.currentUserSubject.asObservable();
    this.loadUserRole();
  }

  public get currentUserValue(): any {
    return this.currentUserSubject.value;
  }

  public get token(): string | null {
    const storedToken = localStorage.getItem('token') || this.currentUserValue?.token || null;
    if (!storedToken) {
      return null;
    }

    let normalized = storedToken.trim();
    if (/^".*"$/.test(normalized)) {
      normalized = normalized.slice(1, -1).trim();
    }

    if (normalized.toLowerCase().startsWith('bearer ')) {
      normalized = normalized.slice(7).trim();
    }

    return normalized || null;
  }

  public get authHeaders(): { [header: string]: string } {
    const token = this.token;
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  public get userRole(): string | null {
    return this.roleSubject.value;
  }

  loadUserRole() {
    const token = this.token;
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const role = payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
        this.roleSubject.next(role);
      } catch (e) {
        console.error('Error parsing token:', e);
        this.roleSubject.next(null);
      }
    }
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/login`,
      { email, password },
      { responseType: 'text' as any }
    ).pipe(
      map((result: any) => {
        let token: string | null = null;

        if (typeof result === 'string') {
          token = result;

          if (token.trim().startsWith('{')) {
            try {
              const parsed = JSON.parse(token);
              token = parsed.token || parsed.access_token || token;
            } catch {
              token = result;
            }
          }
        }

        if (typeof result === 'object' && result !== null) {
          token = result.token || result.access_token || null;
        }

        if (typeof token === 'string') {
          token = token.trim();
          if (token.toLowerCase().startsWith('bearer ')) {
            token = token.slice(7).trim();
          }
        }

        if (token) {
          localStorage.setItem('token', token);

          try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            const role = payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
            const userId = payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'];

            const user = { token, role, userId };
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.currentUserSubject.next(user);
            this.roleSubject.next(role);

            return user;
          } catch (e) {
            console.error('Error parsing token:', e);
            return null;
          }
        }

        return null;
      })
    );
  }

  register(data: any): Observable<string> {
    return this.http.post<string>(`${this.apiUrl}/register`, data, {
      responseType: 'text' as 'json'
    });
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    this.roleSubject.next(null);
    this.router.navigate(['/']);
  }

  isLoggedIn(): boolean {
    return !!this.token;
  }

  isAdmin(): boolean {
    return this.userRole === 'Admin';
  }

  isUser(): boolean {
    return this.userRole === 'User';
  }
}
