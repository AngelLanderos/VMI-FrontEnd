import { Component, input, signal } from '@angular/core';
import { Ticket } from '../../interface/TicketInterfaces';
import { TicketData } from '../../data/ticketsData';
import { TicketStatsComponent } from '../../tickets/ticket-stats/ticket-stats.component';
import { TicketTableComponent } from '../../tickets/ticket-table/ticket-table.component';

@Component({
  selector: 'ticket-managment',
  imports: [TicketStatsComponent, TicketTableComponent],
  templateUrl: './ticket-managment.component.html',
})

export class TicketManagmentComponent {

  ticketData = signal(TicketData);


}
