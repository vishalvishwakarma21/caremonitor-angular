import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CookieService } from 'ngx-cookie-service';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = environment.apiBase;
  constructor(private http: HttpClient, private cookies: CookieService) {}

  login(email: string, password: string) {
    return this.http.post<any>(`${this.api}/api/login`, { email, password }).pipe(
      map(res => {
        if (res?.token) {
          this.cookies.set('auth_token', res.token, undefined, '/');
          this.cookies.set('user_email', res.user?.email || email, undefined, '/');
        }
        return res;
      })
    );
  }

  logout() {
    this.cookies.delete('auth_token', '/');
    this.cookies.delete('user_email', '/');
  }

  isAuthenticated(): boolean {
    return this.cookies.check('auth_token');
  }

  getToken(): string | null {
    return this.cookies.get('auth_token') || null;
  }

  getUserEmail(): string | null {
    return this.cookies.get('user_email') || null;
  }
}
