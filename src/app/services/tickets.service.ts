import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { newTicketParams, Ticket } from '../interface/TicketInterfaces';

@Injectable({
  providedIn: 'root'
})

export class TicketsService {

  private http = inject(HttpClient);
  private APIurl = 'http://localhost:3000/TicketManagment';

  constructor() {
}

  getTickets(query: any): Observable<Ticket[]>{
    return this.http.post<Ticket[]>(`${this.APIurl}/getTickets`,{query})
  };

  createNewTicket(newTicket: Ticket) : Observable<any>{
    return this.http.post<any>(`${this.APIurl}/createNewTicket`,{newTicket})
  }

  updateTicket(newTicketParams: newTicketParams) : Observable<any>{
    return this.http.post<any>(`${this.APIurl}/updateTicket`,{newTicketParams});
  }
};
