import { Component, inject, input, signal } from '@angular/core';
import { Ticket } from '../../interface/TicketInterfaces';
import { TicketDetailsComponent } from '../ticket-details/ticket-details.component';
import { TicketsService } from '../../services/tickets.service';

@Component({
  selector: 'ticket-table',
  imports: [TicketDetailsComponent],
  templateUrl: './ticket-table.component.html',
})

export class TicketTableComponent {

  ticketService = inject(TicketsService);
  tableData = input.required<Ticket[]>();
  tickets = signal<Ticket[]>([]);
  currentTicket = signal<Ticket>({
    title: '',
    description: '',
    status: '',
    priority: '',
    createdBy: '',
    assignedTo: '',
    createdAt: new Date(),
    updatedAt: new Date(),
    comments: [],
    area: ''
  });

  ngOnInit(){
    this.ticketService.getTickets({}).subscribe({
      next: res => {
        this.tickets.set(res);
      }
    })
  }


}
