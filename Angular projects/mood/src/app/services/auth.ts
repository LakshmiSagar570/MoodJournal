
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

interface LoginDto {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.loginApiUrl; // Use environment variable for API base URL

  constructor(private http: HttpClient) {}

  login(credentials: LoginDto): Observable<any> {
    console.log('AuthService: Sending login request:', credentials);
    return this.http.post<any>(`${this.apiUrl}/login`, credentials);
  }

  register(user: { Name: string; email: string; password: string }): Observable<any> {
    console.log('AuthService: Sending register request:', user);
    return this.http.post<any>(`${this.apiUrl}/register`, user);
  }

  setToken(token: string): void {
    localStorage.setItem('token', token);
    console.log('AuthService: Token stored:', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUserId(): string | null {
    const token = this.getToken();
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const userId = payload['id'];
        if (!userId) {
          console.warn('AuthService: No user ID in token payload');
          return null;
        }
        return userId;
      } catch (err) {
        console.error('AuthService: Invalid token format:', err);
        return null;
      }
    }
    return null;
  }

  logout(): void {
    localStorage.removeItem('token');
    console.log('AuthService: Token cleared');
  }

  private getCsrfToken(): string {
    return localStorage.getItem('csrfToken') || ''; // Assume backend provides CSRF token
  }
}
