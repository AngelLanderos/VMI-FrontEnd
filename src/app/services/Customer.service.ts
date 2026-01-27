import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CreateJourney, CustomerResponse, LandingPartNumberResponse } from '../interface/Interfaces';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  constructor() { }

  private http = inject(HttpClient);
  private apiUrl = `https://wmsvantec.com.mx:3006/customer`;
  // private apiUrl = 'http://localhost:3000/customer';



  getCustomers(): Observable<CustomerResponse[]>{
    return this.http.get<CustomerResponse[]>(`${this.apiUrl}/getCustomers`);
  }

};
