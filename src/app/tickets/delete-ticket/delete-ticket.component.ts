import { Component, signal } from '@angular/core';
import Swal from 'sweetalert2';

@Component({
  selector: 'delete-ticket',
  imports: [],
  templateUrl: './delete-ticket.component.html',
})
export class DeleteTicketComponent {
  cancelationComment = signal<String>('');

  deniedTicket() {
    Swal.fire({
      title: 'Confirmación de eliminación',
      icon: 'warning',
      text: '¿Esta seguro que quiere descartar este ticket?',
      target: document.getElementById('my_modal_3')!,
      showCancelButton: true,
      confirmButtonColor: '#f85956ff',
      cancelButtonColor: '#a1a1a1',
      confirmButtonText: 'Descartar',
      cancelButtonText: 'Cancelar',
    });
  }
}
