import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, forkJoin, map, Observable, of } from 'rxjs';
import {
  DetailInbound,
  GeneralInbound,
  Inbound,
  InboundsByCustomerAndOtherData,
  ListInbound,
} from '../interface/inbounds.interface';
import { InboundDetails } from '../components/inbounds/inboundDetails/inboundDetails';

@Injectable({
  providedIn: 'root',
})
export class InboundService {
  constructor() {}

  private apiUrl = 'https://wmsvantec.com.mx:3001/Inbound';
  // private apiUrl = 'http://localhost:3000/inbound';

  private allCustomers = [
    'GOLDEN VALLEY',
    'LEMIRE PRECISION INC',
    'QIANLIMA',
    'SYNTURN',
    'TSP ELECTRONICS',
    'DONALDSON',
    'HOVO',
    'AHLSTROM',
    'WONDER',
  ];

  private http = inject(HttpClient);

  getGeneralInbounds(customers: string[], VMIToken: string): Observable<any> {
    let ajustCustomers = customers.filter((customer) => customer !== 'SENSATA');
    let Warehouse = 'LC-AGS';

    if (ajustCustomers.includes('DONALDSON')) {
      ajustCustomers = ['HOVO'];
    }

    if (ajustCustomers.includes('HOVO')) {
      Warehouse = 'RPK-2';
    }

    if (customers.includes('VANTEC')) {
      ajustCustomers = this.allCustomers;
    }

    const customerQuery = ajustCustomers.map((customer) => ({
      Customer: customer,
    }));

    const httpHeaders: HttpHeaders = new HttpHeaders({
      Authorization: `Bearer ${VMIToken}`,
    });

    return this.http
      .post<any>(
        `${this.apiUrl}/GetInboundsByWarehouseAndContainer`,
        { Warehouse, Customer: { $or: customerQuery } },
        { headers: httpHeaders },
      )
      .pipe(catchError(() => of([])));
  }

  getInboundDetails(
    InboundFolio: string,
    customer: string,
    VMIToken: string,
  ): Observable<{ message: string; status: number; data: ListInbound[] }> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${VMIToken}`,
    });

    const Filter = {
      $or: [{ Warehouse: 'LC-AGS' }, { Warehouse: 'RPK-2' }],
      Customer: customer,
      InboundFolio,
    };
    // const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});
    return this.http.post<{
      message: string;
      status: number;
      data: ListInbound[];
    }>(`${this.apiUrl}/GetInboundsDetails`, { Filter }, { headers });
  }

  getInboundsWithDetail(
    customers: string[],
    VMIToken: string,
    isPartNumber: boolean,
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
        `${this.apiUrl}/GetInboundsDetailsByCustomers`,
        { Warehouse: 'LC-AGS', Filter: { $or: customerQuery }, isPartNumber },
        { headers },
      )
      .pipe(catchError(() => of([])));
  }

  getInboundsPartNumber(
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
        `${this.apiUrl}/GetInboundsByCustomerAndPartNumber`,
        { Warehouse: 'LC-AGS', Customer: { $or: customerQuery } },
        { headers },
      )
      .pipe(catchError(() => of([])));
  }

  getInboundPartNumberDetails(
    PartNumber: string,
    customer: string,
    VMIToken: string,
  ): Observable<any> {
    const Filter = {
      Warehouse: 'LC-AGS',
      Customer: customer,
      $or: [{ PartNumber }, { Equivalent: PartNumber }],
    };

    const headers = new HttpHeaders({
      Authorization: `Bearer ${VMIToken}`,
    });

    return this.http
      .post<any>(`${this.apiUrl}/GetInboundsDetails`, { Filter }, { headers })
      .pipe(catchError(() => of([])));
  }
}
