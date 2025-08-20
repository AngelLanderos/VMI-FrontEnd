import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { TicketsService } from '../../services/tickets.service';

@Component({
  selector: 'ticket-stats',
  imports: [],
  templateUrl: './ticket-stats.component.html',
})
export class TicketStatsComponent {

  private authService = inject(AuthService);
  private ticketService = inject(TicketsService);

  openTickets = input.required<number>()
  closedTickets = input.required<number>()

  userInformation = signal(this.authService.getUserInfo());

  isUser = computed(() =>
    this.userInformation().rol === 'user' ? true : false
  )

  statsEffect = effect(() => {
    this.ticketService.getTickets({status: 'Closed'}).subscribe({
      next: (res) => {
        console.log(res.length);
      },
      error: (error) => {
        throw new Error(error);
      }
    })
  });

 }
