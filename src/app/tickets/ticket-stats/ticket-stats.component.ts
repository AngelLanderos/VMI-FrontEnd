import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'ticket-stats',
  imports: [],
  templateUrl: './ticket-stats.component.html',
})
export class TicketStatsComponent {

  private authService = inject(AuthService);

  userRoles = signal(this.authService.getUserInfo());



 }
