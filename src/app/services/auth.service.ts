import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { PerfomanceStatsComponent } from '../pages/perfomance-stats/perfomance-stats.component';
import { Observable } from 'rxjs';
import { loginResponse, User } from '../interface/TicketInterfaces';

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  private http = inject(HttpClient);
  private apiURL = 'http://localhost:3000/auth';

  constructor() { }

  login(employeeId: number, password: string) : Observable<loginResponse>{
    return this.http.post<loginResponse>(`${this.apiURL}/login`,{employeeId,password});
  }

  getUserInfo(): User {
    return {
  rol: localStorage.getItem('rol') ?? '',
  username: localStorage.getItem('username') ?? '',
  area: localStorage.getItem('area') ?? '',
  email: '',
  password: '',
  employeeId: 0,
  isNewUser: false
}
  }

  getUsers(filter: any) : Observable<User[]>{
    return this.http.post<User[]>(`${this.apiURL}/getUsers`,{filter})
  }

  createUser(user: User) : Observable<any>{
    return this.http.post<any>(`${this.apiURL}/createUser`,{user});
  }

  updateUser(employeeId: number,user: any){
    return this.http.post(`${this.apiURL}/updateUser`,{employeeId,user});
  }

  deleteUser(employeeId: number): Observable<any>{
    return this.http.post(`${this.apiURL}/deleteUser`,{employeeId});
  }

  updatePassword(newPassword: string, employeeId: number){
    return this.http.post(`${this.apiURL}/updatePassword`,{newPassword, employeeId});
  };

  recoverPassword(recoverEmail: string) : Observable<any>{
       return this.http.post(`${this.apiURL}/recoverPassword`,{recoverEmail});
  };
}
