import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { PerfomanceStatsComponent } from '../pages/perfomance-stats/perfomance-stats.component';
import { Observable } from 'rxjs';
import { loginResponse, User } from '../interface/TicketInterfaces';

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  http = inject(HttpClient);
  apiURL = 'http://localhost:3000/auth';

  constructor() { }

  login(userName: string, password: string) : Observable<loginResponse>{
    return this.http.post<loginResponse>(`${this.apiURL}/login`,{userName,password});
  }

  getUserInfo(): User {

    return {
      rol: localStorage.getItem('rol') ?? '',
      username: localStorage.getItem('username') ?? '',
      area: localStorage.getItem('area') ?? '',
      email: ''
    }

  }

}
