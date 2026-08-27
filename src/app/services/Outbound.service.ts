import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, filter, Observable, of } from 'rxjs';
import {
  DetailOutbound,
  GeneralOutbound,
  ListOutbound,
  OutboundsByCustomerAndOtherData,
} from '../interface/outbounds.interface';

@Injectable({
  providedIn: 'root',
})
export class OutboundService {
  constructor() {}

  private apiUrl = 'https://wmsvantec.com.mx:3001/Outbound';
  // private apiUrl = 'http://localhost:3000/outbound';

  private http = inject(HttpClient);

  private allCustomers = [
    'GOLDEN VALLEY',
    'LEMIRE PRECISION INC',
    'QIANLIMA',
    'SYNTURN',
    'TSP ELECTRONICS',
    // 'DONALDSON',
    'HOVO',
    'AHLSTROM',
    'WONDER',
    //WONDER: COMPANY
  ];

  getOutbounds(customers: string[], VMIToken: string): Observable<any> {
    let ajustCustomers = customers.filter((customer) => customer !== 'SENSATA');

    if (ajustCustomers.includes('DONALDSON')) {
      ajustCustomers = ['HOVO'];
    }

    let Warehouse = 'LC-AGS';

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

    console.log({ customerQuery });

    return this.http.post<any>(
      `${this.apiUrl}/GetOutboundsByWarehouseAndContainer`,
      { Warehouse, Customer: { $or: customerQuery } },
      { headers: httpHeaders },
    );
  }

  getOutboundDetails(
    OutboundFolio: string,
    customer: string,
    VMIToken: string,
  ): Observable<{ message: string; status: number; data: ListOutbound[] }> {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${VMIToken}`,
    });

    const Filter = {
      $or: [{ Warehouse: 'LC-AGS' }, { Warehouse: 'RPK-2' }],
      Customer: customer,
      OutboundFolio,
    };

    return this.http.post<{
      message: string;
      status: number;
      data: ListOutbound[];
    }>(`${this.apiUrl}/GetOutboundsDetails`, { Filter }, { headers });
  }

  getOutboundsWithDetail(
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
        `${this.apiUrl}/GetOutboundsDetailsByCustomer`,
        { Warehouse: 'LC-AGS', Filter: { $or: customerQuery }, isPartNumber },
        { headers },
      )
      .pipe(catchError(() => of([])));
  }

  getOutboundsPartNumber(
    customers: string[],
    VMIToken: string,
  ): Observable<any> {
    let ajustCustomers = customers.filter((customer) => customer !== 'SENSATA');

    if (customers.includes('VANTEC')) {
      ajustCustomers = this.allCustomers;
    }

    //TODO: Revisar la función porque entra al

    const customerQuery = ajustCustomers.map((customer) => ({
      Customer: customer,
    }));

    const headers = new HttpHeaders({
      Authorization: `Bearer ${VMIToken}`,
    });

    return this.http
      .post<any>(
        `${this.apiUrl}/GetOutboundsByCustomerAndPartNumber`,
        { Warehouse: 'LC-AGS', Customer: { $or: customerQuery } },
        { headers },
      )
      .pipe(catchError(() => of([])));
  }

  getOutboundPartNumberDetails(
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
      .post<any>(`${this.apiUrl}/GetOutboundsDetails`, { Filter }, { headers })
      .pipe(catchError(() => of([])));
  }
}
