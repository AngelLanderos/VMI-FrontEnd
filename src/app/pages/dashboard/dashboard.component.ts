import { Component, signal } from '@angular/core';
import { TicketManagmentComponent } from '../ticket-managment/ticket-managment.component';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { ToastNotificationComponent } from '../../shared/toast-notification/toast-notification.component';

@Component({
  selector: 'app-dashboard',
  imports: [TicketManagmentComponent,NavbarComponent ,RouterOutlet, ToastNotificationComponent],
  templateUrl: './dashboard.component.html',
})

export class DashboardComponent {

  username = signal('');
  showNotification = signal(false);

  ngOnInit(){

    this.username.set(localStorage.getItem('username') ?? '');

    this.showNotification.set(true);

    setTimeout(() => {
      this.showNotification.set(false);
    },3000);

  };

  


}
