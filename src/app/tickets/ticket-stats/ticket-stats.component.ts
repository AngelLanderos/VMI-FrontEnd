import { Component, computed, inject, signal } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'ticket-stats',
  imports: [],
  templateUrl: './ticket-stats.component.html',
})
export class TicketStatsComponent {

  private authService = inject(AuthService);

  userInformation = signal(this.authService.getUserInfo());

  isUser = computed(() =>
    this.userInformation().rol === 'user' ? true : false
  )

 }
