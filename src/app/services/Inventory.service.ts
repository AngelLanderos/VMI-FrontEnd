import { HttpClient, HttpHeaders } from "@angular/common/http";
import { inject, Inject, Injectable } from "@angular/core";
import { catchError, Observable, of } from "rxjs";
import { DetailInventory, GeneralInventory } from "../interface/Interfaces";


@Injectable({
  providedIn: 'root'
})
export class InventoryService {

  constructor() { }

  private http = inject(HttpClient);
  private apiUrl = 'https://wmsvantec.com.mx:3001/Inventory';
  // private apiUrl = 'https://localhost:3000/inventory';

  private allCustomers = ["GOLDEN VALLEY","LEMIRE PRECISION INC","QIANLIMA","SYNTURN","TSP ELECTRONICS"];

  getGeneralInventory(customers: string[], VMIToken: string) : Observable<{message: string, status: number, data: GeneralInventory[]}>{
    // const httpHeaders:HttpHeaders = new HttpHeaders({Authorization:`Bearer ${Token}`});

    let ajustCustomers = customers.filter(customer => customer !== "SENSATA");

    if(customers.includes("VANTEC")){
      ajustCustomers = this.allCustomers;
    };

    const customerQuery = ajustCustomers.map(customer => ({
      Customer: customer
    }));

    const headers = new HttpHeaders({
      Authorization: `Bearer ${VMIToken}`
    });


    const Filter = {"$ifNull":["$PartNumber",{"ifNull":["$Equivalent",false]}]};

    return this.http.post<{message: string, status: number, data: GeneralInventory[]}>(`${this.apiUrl}/GetInventoryByWarehouseAndCustomer`,{Warehouse:'LC-AGS',Customer: {'$or':customerQuery}},{headers});

  };

  getInventoryDetails(PartNumber:string, Customer: string, VMIToken: string ) : Observable<{message: string, status: number, data: DetailInventory[]}>{

    const Filter = {Stock:{$ne:0},Warehouse:'LC-AGS',Customer,$or:[{PartNumber},{Equivalent:PartNumber}]};

     const headers = new HttpHeaders({
      Authorization: `Bearer ${VMIToken}`
    });

    return this.http.post<{message: string, status: number, data: DetailInventory[]}>(`${this.apiUrl}/GetInventoryDetails`, {Filter}, {headers});

  };

  getInventoryWithDetail(customers: string[], VMIToken: string): Observable<any> {

        let ajustCustomers = customers.filter(customer => customer !== "SENSATA");

        if(customers.includes("VANTEC")){
          ajustCustomers = this.allCustomers;
        };

        const customerQuery = ajustCustomers.map(customer => ({
          Customer: customer
        }));

      const headers = new HttpHeaders({
        Authorization: `Bearer ${VMIToken}`
      });

       return this.http.post<any>(`${this.apiUrl}/GetInventoryDetailsByCustomers`,{ Warehouse: 'LC-AGS', Filter: {'$or':customerQuery}}, { headers }
        ).pipe(
          catchError(() => of([]))
        );

    };
};
