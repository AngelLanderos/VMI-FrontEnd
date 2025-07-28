import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Ticket } from '../interface/TicketInterfaces';

@Injectable({
  providedIn: 'root'
})

export class TicketsService {

  private http = inject(HttpClient);
  private APIurl = 'http://localhost:3000/TicketManagment';

  constructor() {
}

  getTickets(): Observable<Ticket[]>{
    return this.http.get<Ticket[]>(`${this.APIurl}/getTickets`)
  };

  createNewTicket(newTicket: Ticket) : Observable<any>{
    return this.http.post<any>(`${this.APIurl}/createNewTicket`,{newTicket})
  }

}
