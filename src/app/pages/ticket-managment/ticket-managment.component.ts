import { Component, computed, inject, input, signal } from '@angular/core';
import { TicketData } from '../../data/ticketsData';
import { TicketStatsComponent } from '../../tickets/ticket-stats/ticket-stats.component';
import { TicketTableComponent } from '../../tickets/ticket-table/ticket-table.component';
import { AuthService } from '../../services/auth.service';
import { TicketsService } from '../../services/tickets.service';
import { Ticket, User } from '../../interface/TicketInterfaces';
import { TicketUtilites } from '../../utilities/ticket.utilities';


@Component({
  selector: 'ticket-managment',
  imports: [TicketStatsComponent, TicketTableComponent],
  templateUrl: './ticket-managment.component.html',
})

export class TicketManagmentComponent {

  authService = inject(AuthService);
  ticketService = inject(TicketsService);

  userInformation = signal<User>(this.authService.getUserInfo());
  ticketData = signal(TicketData);
  currentStatusFilter = signal('');

  currentPriorityFilter = signal('');
  tickets = signal<Ticket[]>([]);


  ngOnInit(){
    this.ticketService.getTickets(TicketUtilites.switchTicketFilter(this.userInformation().rol,this.userInformation().username, this.userInformation().area)).subscribe({
      next: res => {
        console.log(TicketUtilites.switchTicketFilter(this.userInformation().rol,this.userInformation().username, this.userInformation().area));
        this.tickets.set(res);
      }
    })
  }

//  currentFilter = computed(() => {
//     status: this.currentFilter(),
//     prory
//     this.currentPriorityFilter()
//   })

};
