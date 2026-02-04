import { HttpClient, HttpHeaders } from '@angular/common/http';
 import { inject, Injectable } from '@angular/core';
 import { catchError, Observable, switchMap, tap } from 'rxjs';
 import { CurrentUser, loginResponse, User } from '../interface/Interfaces';
import { UserStoreService } from './user-store.service';

 @Injectable({ providedIn: 'root' })
 export class AuthService {
   private http = inject(HttpClient);

   private apiUrl = 'https://wmsvantec.com.mx:3006/auth';
  //  private apiUrl = 'http://localhost:3000/auth';

   private accessToken: string | null = null;

   constructor(private userStore: UserStoreService) {}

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
             this.accessToken = res.token;
           }
         }),
       );
   }

   getAccessToken(): string | null {
     return this.accessToken;
   }

   setAccessToken(token: string) {
     this.accessToken = token;
   }

   clearSession() {
     this.accessToken = null;
   }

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

   me() {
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
           this.accessToken = res.token;
         }),
       );
   }

   logout() {
     this.userStore.clearUser();
     this.accessToken = null;
   }

   initSession() {
    return this.me().pipe(
      tap(user => this.userStore.setUser(user)),
      catchError(() =>
        this.refreshToken().pipe(
          switchMap(() => this.me()),
          tap(user => this.userStore.setUser(user))
        )
      )
    );
}

 }
