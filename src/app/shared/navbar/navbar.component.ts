import { Component, inject, input } from '@angular/core';
import { SidebarHeaderComponent } from './sidebar-header/sidebar-header.component';
import { SidebarItemComponent } from './sidebar-item/sidebar-item.component';
import { RouteInfo } from '../../interface/TicketInterfaces';
import { NewTicketComponent } from "../../tickets/new-ticket/new-ticket.component";
import { Router } from '@angular/router';
import Swal from 'sweetalert2'


@Component({
  selector: 'app-navbar',
  imports: [SidebarHeaderComponent, SidebarItemComponent, NewTicketComponent],
  templateUrl: './navbar.component.html',
})

export class NavbarComponent {

  currentUserName = input.required();
  router = inject(Router);

  routes : RouteInfo[] = [
     {
      path: '/dashboard/ticketManagment',
      title: 'Inicio'
     },
     {
      path: '/dashboard/userManagment',
       title: 'Usuarios'
     }
    //  ,
    //  {
    //   path: '/dashboard/stats',
    //   title: 'Estadisticas'
    //  }
  ]

  logOut() {
    Swal.fire({
      title: 'Cerrar sesión',
      icon: 'question',
      showCancelButton: true,
      showConfirmButton: true,
      confirmButtonColor: '#f85956ff',
      cancelButtonColor: 'gray',
      confirmButtonText: 'Confirmar',
      cancelButtonText: 'Cancelar'
    }).then(
      (res) => {
        if(res.isConfirmed){
          localStorage.clear();
          this.router.navigate(['/login'])
        }
      }
    )
  }

}
