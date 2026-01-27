import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CatalogItems, CatalogServerResponse } from '../interface/Interfaces';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CatalogService {

  constructor() { }

  private apiUrl = 'https://wmsvantec.com.mx:3001/Catalog';
  // private apiUrl = 'https://localhost:3000/inventory';

  private http = inject(HttpClient);

  GetSimplifiedCustomerCatalog(customer: string, Token: string): Observable<CatalogServerResponse> {

    const Filter = {Customer: customer, Type: 1};
    const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<CatalogServerResponse>(`${this.apiUrl}/GetSimplifiedCustomerCatalog`,{Filter},{headers:httpHeaders });
  };

}
