import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Inject, Injectable } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';
import {
  DetailInventory,
  GeneralInventory,
  InventoryForHovo,
  InventoryForHOVOResponse,
} from '../interface/inventory.interface';
import { SpecialReportHOVOResponse } from '../interface/HOVO.interface';

@Injectable({
  providedIn: 'root',
})
export class InventoryService {
  constructor() {}

  private http = inject(HttpClient);
  private apiUrl = 'https://wmsvantec.com.mx:3001/Inventory';
  // private apiUrl = 'https://localhost:3000/inventory';

  private allCustomers = [
    'GOLDEN VALLEY',
    'LEMIRE PRECISION INC',
    'QIANLIMA',
    'SYNTURN',
    'TSP ELECTRONICS',
    'DONALDSON',
    'HOVO',
    'AHLSTROM',
    'WONDER'
  ];

  getGeneralInventory(
    customers: string[],
    VMIToken: string,
  ): Observable<{
    message: string;
    status: number;
    data: GeneralInventory[];
  }> {
    // const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});

    let ajustCustomers = customers.filter((customer) => customer !== 'SENSATA');

    if (customers.includes('VANTEC')) {
      ajustCustomers = this.allCustomers;
    }

    const customerQuery = ajustCustomers.map((customer) => ({
      Customer: customer,
    }));

    const headers = new HttpHeaders({
      Authorization: `Bearer ${VMIToken}`,
    });

    const Filter = {
      $ifNull: ['$PartNumber', { ifNull: ['$Equivalent', false] }],
    };

    console.log({ customerQuery });

    return this.http.post<{
      message: string;
      status: number;
      data: GeneralInventory[];
    }>(
      `${this.apiUrl}/GetInventoryByWarehouseAndCustomer`,
      { Warehouse: 'RPK-2', Customer: { $or: customerQuery } },
      { headers },
    );
  }

  getInventoryDetails(
    PartNumber: string,
    Customer: string,
    VMIToken: string,
  ): Observable<{ message: string; status: number; data: DetailInventory[] }> {
    const Filter = {
      Stock: { $ne: 0 },
      Warehouse: 'RPK-2',
      Customer,
      $or: [{ PartNumber }, { Equivalent: PartNumber }],
    };

    const headers = new HttpHeaders({
      Authorization: `Bearer ${VMIToken}`,
    });

    return this.http.post<{
      message: string;
      status: number;
      data: DetailInventory[];
    }>(`${this.apiUrl}/GetInventoryDetails`, { Filter }, { headers });
  }

  getInventoryWithDetail(
    customers: string[],
    VMIToken: string,
  ): Observable<any> {
    let ajustCustomers = customers.filter((customer) => customer !== 'SENSATA');

    if (customers.includes('VANTEC')) {
      ajustCustomers = this.allCustomers;
    }

    const customerQuery = ajustCustomers.map((customer) => ({
      Customer: customer,
    }));

    const headers = new HttpHeaders({
      Authorization: `Bearer ${VMIToken}`,
    });

    return this.http
      .post<any>(
        `${this.apiUrl}/GetInventoryDetailsByCustomers`,
        {
          Warehouse: 'RPK-2',
          Filter: { $or: customerQuery },
          Stock: { $gt: 0 },
        },
        { headers },
      )
      .pipe(catchError(() => of([])));
  }

  GetInventoryForHOVO(Token: String): Observable<SpecialReportHOVOResponse> {
    const httpHeaders: HttpHeaders = new HttpHeaders({
      Authorization: `Bearer ${Token}`,
    });

    return this.http.get<SpecialReportHOVOResponse>(
      `${this.apiUrl}/GetInventoryForHOVO`,
      { headers: httpHeaders },
    );
  }

  GetReservedInventoryForHOVO(
    Token: String,
  ): Observable<SpecialReportHOVOResponse> {
    const httpHeaders: HttpHeaders = new HttpHeaders({
      Authorization: `Bearer ${Token}`,
    });
    return this.http.get<SpecialReportHOVOResponse>(
      `${this.apiUrl}GetReservedInventoryForHOVO`,
      { headers: httpHeaders },
    );
  }
}
