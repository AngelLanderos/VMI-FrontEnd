import { Component } from '@angular/core';
import Swal from 'sweetalert2';

@Component({
  selector: 'delete-ticket',
  imports: [],
  templateUrl: './delete-ticket.component.html',
})
export class DeleteTicketComponent {

  deniedTicket(){
Swal.fire({
  title: "Confirmación de eliminación",
  icon: 'warning',
  text: '¿Esta seguro que quiere descartar este ticket?',
  target: document.getElementById('my_modal_3')!,
  showCancelButton: true,
  confirmButtonColor: '#fb2c36',
  cancelButtonColor: '#a1a1a1',
  confirmButtonText: "Descartar",
  cancelButtonText: 'Cancelar'
  })

  }

 }
