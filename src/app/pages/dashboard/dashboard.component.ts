import { Component } from '@angular/core';
import { TicketManagmentComponent } from '../ticket-managment/ticket-managment.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [TicketManagmentComponent, RouterOutlet],
  templateUrl: './dashboard.component.html',
})

export class DashboardComponent {

}
