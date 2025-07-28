import { Component } from '@angular/core';
import { SidebarHeaderComponent } from './sidebar-header/sidebar-header.component';
import { SidebarItemComponent } from './sidebar-item/sidebar-item.component';
import { RouteInfo } from '../../interface/TicketInterfaces';
import { NewTicketComponent } from "../../tickets/new-ticket/new-ticket.component";
import Swal from 'sweetalert2'


@Component({
  selector: 'app-navbar',
  imports: [SidebarHeaderComponent, SidebarItemComponent, NewTicketComponent],
  templateUrl: './navbar.component.html',
})

export class NavbarComponent {

  routes : RouteInfo[] = [
     {
      path: 'dashboard/ticketManagment',
      title: 'Inicio'
     },
     {
      path: 'dashboard/stats',
      title: 'Estadisticas'
     }
  ]

}
