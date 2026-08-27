import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, of, switchMap, tap, throwError } from 'rxjs';
import { CurrentUser, loginResponse, User } from '../interface/user.interface';
import { UserStoreService } from './user-store.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private userStore = inject(UserStoreService);

  // private apiUrl = 'http://localhost:3000/auth';
  private apiUrl = 'https://wmsvantec.com.mx:3006/auth';

  private accessToken: string | null = null;

  /* =========================
     TOKEN MANAGEMENT
  ========================== */

  //TODO: 

  getAccessToken(): string | null {
    return this.accessToken ?? localStorage.getItem('access_token');
  }

  setAccessToken(token: string) {
    this.accessToken = token;
    localStorage.setItem('access_token', token);
  }

  clearSession() {
    this.accessToken = null;
    localStorage.removeItem('access_token');
    localStorage.removeItem('customer');
    this.userStore.clearUser();
  }

  /* =========================
     AUTH
  ========================== */

  login(email: string, password: string): Observable<loginResponse> {
    return this.http
      .post<loginResponse>(
        `${this.apiUrl}/login`,
        { email, password },
        { withCredentials: true },
      )
      .pipe(
        tap((res) => {
          if (!res.isNewUser) {
            this.setAccessToken(res.token);
          }
        }),
      );
  }

  me(): Observable<CurrentUser> {
    return this.http.get<CurrentUser>(`${this.apiUrl}/me`, {
      withCredentials: true,
    });
  }

  refreshToken(): Observable<{ token: string }> {
    return this.http
      .get<{
        token: string;
      }>(`${this.apiUrl}/refresh`, { withCredentials: true })
      .pipe(
        tap((res) => {
          this.setAccessToken(res.token); // ✅ CORREGIDO
        }),
      );
  }

  logout() {
    this.clearSession();
  }

  initSession(): Observable<CurrentUser | null> {
    const token = this.getAccessToken();

    if (token) {
      return this.me().pipe(
        tap((user) => this.userStore.setUser(user)),
        catchError(() => {
          // Token vencido → intenta refresh
          return this.tryRefresh();
        }),
      );
    }

    // 2️⃣ Si no hay token → intenta refresh directamente
    return this.tryRefresh();
  }

  private tryRefresh(): Observable<CurrentUser | null> {
    return this.refreshToken().pipe(
      switchMap(() => this.me()),
      tap((user) => this.userStore.setUser(user)),
      catchError(() => {
        this.clearSession();
        return of(null);
      }),
    );
  }

  /* =========================
     USERS (sin cambios)
  ========================== */

  getUsers(filter: any): Observable<User[]> {
    return this.http.post<User[]>(`${this.apiUrl}/getUsers`, { filter });
  }

  createUser(user: User): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/createUser`, { user });
  }

  deleteUser(employeeId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/deleteUser`, { employeeId });
  }

  updatePassword(newPassword: string, email: string) {
    return this.http.post(`${this.apiUrl}/updatePassword`, {
      newPassword,
      email,
    });
  }

  recoverPassword(recoverEmail: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/recoverPassword`, { recoverEmail });
  }
}
