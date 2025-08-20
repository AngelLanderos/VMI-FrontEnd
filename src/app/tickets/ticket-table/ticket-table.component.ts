import { Component, inject, input, signal } from '@angular/core';
import { Ticket } from '../../interface/TicketInterfaces';
import { TicketDetailsComponent } from '../ticket-details/ticket-details.component';
import { TicketsService } from '../../services/tickets.service';
import { TextStatusPipe } from '../../pipes/textStatus.pipe';
import { TextPriorityPipe } from '../../pipes/textPriority.pipe';
import { ColorStatusPipe } from '../../pipes/colorStatus.pipe';
import { ColorTextPriorityPipe } from '../../pipes/colorTextPriority.pipe';

@Component({
  selector: 'ticket-table',
  imports: [TicketDetailsComponent, TextStatusPipe,TextPriorityPipe, ColorStatusPipe, ColorTextPriorityPipe],
  templateUrl: './ticket-table.component.html',
})

export class TicketTableComponent {

  ticketService = inject(TicketsService);
  tableData = input.required<Ticket[]>();
  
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



}
