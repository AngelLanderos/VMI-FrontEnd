import { Component, computed, effect, inject, input, resource, signal } from '@angular/core';
import { TicketData } from '../../data/ticketsData';
import { TicketStatsComponent } from '../../tickets/ticket-stats/ticket-stats.component';
import { TicketTableComponent } from '../../tickets/ticket-table/ticket-table.component';
import { rxResource } from '@angular/core/rxjs-interop';
import { AuthService } from '../../services/auth.service';
import { TicketsService } from '../../services/tickets.service';
import { Ticket, User } from '../../interface/TicketInterfaces';
import { TicketUtilites } from '../../utilities/ticket.utilities';
import { of } from 'rxjs';
import { FilterTablePipe } from '../../pipes/filterTable.pipe';


@Component({
  selector: 'ticket-managment',
  imports: [TicketStatsComponent, TicketTableComponent, FilterTablePipe],
  templateUrl: './ticket-managment.component.html',
})

export class TicketManagmentComponent {

  authService = inject(AuthService);
  ticketService = inject(TicketsService);

  userInformation = signal<User>(this.authService.getUserInfo());
  ticketData = signal(TicketData);
  currentStatusFilter = signal('');
  openTickets = signal(0);
  closedTickets = signal(0);

  currentPriorityFilter = signal('');
  tickets = signal<Ticket[]>([]);

  ngOnInit(){
    this.ticketService.getTickets(TicketUtilites.switchTicketFilter(this.userInformation().rol,this.userInformation().username, this.userInformation().area)).subscribe({
      next: res => {
        this.tickets.set(res);
        this.openTickets.set(this.tickets().filter( (ticket) => ticket.status != 'Closed').length);
        this.closedTickets.set(this.tickets().filter( (ticket) => ticket.status === 'Closed').length);
      }
    })
  };



  // currentFilter = computed(() => {
  //   const filter: any = {};

  //   if (this.currentPriorityFilter()) {
  //     filter.priority = this.currentPriorityFilter();
  //   }

  //   if (this.currentStatusFilter()) {
  //     filter.status = this.currentStatusFilter();
  //   }

  //   return filter;
  // });

  // filterResource = rxResource({
  //   request: () => ({query: this.currentFilter()}),
  //   loader: ({request}) => {
  //     if (!request.query) return of([]);

  //     return this.ticketService.getTickets(request.query);
  //   }
  // });

};
