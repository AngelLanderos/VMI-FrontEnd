import { Injectable, signal } from '@angular/core';
import { CurrentUser } from '../interface/Interfaces';

@Injectable({
  providedIn: 'root'
})
export class UserStoreService {

  constructor() { }

   private _user = signal<CurrentUser | null>(null);

  // Exponemos el signal (solo lectura)
  user = this._user.asReadonly();

  setUser(user: CurrentUser) {
    this._user.set(user);
  }

  clearUser() {
    this._user.set(null);
  }

  isLoggedIn(): boolean {
    return !!this._user();
  }

  hasRole(role: string): boolean {
    return this._user()?.role === role;
  }

}
