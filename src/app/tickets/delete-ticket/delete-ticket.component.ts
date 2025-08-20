import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { TicketsService } from '../../services/tickets.service';
import Swal from 'sweetalert2';
import { Ticket, TicketComment } from '../../interface/TicketInterfaces';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'delete-ticket',
  imports: [],
  templateUrl: './delete-ticket.component.html',
})
export class DeleteTicketComponent {
  private ticketService = inject(TicketsService);
  fb = inject(FormBuilder);

  cancelationComment = signal<string>('');
  currentTicket = input.required<Ticket>();
  // actionInformation = input.required({})
  username = localStorage.getItem('username') ?? '';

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
    }).then((res) => {
      if (res.isConfirmed) {

        const newComment: TicketComment = {
          author: this.username,
          message: this.cancelationComment(),
          createdAt: new Date(),
          commentType: 'cancelation',
        };

        forkJoin({
          comment: this.ticketService.addComment(
            this.currentTicket().title,
            newComment
          ),
          status: this.ticketService.updateTicketStatus(
            this.currentTicket().title,
            'Rejected'
          ),
        }).subscribe({
          next: (results) => {
            console.log('Resultados', results);
            Swal.fire({
              title: 'Ticket descartado correctamente',
              target: document.getElementById('my_modal_4')!,
              icon: 'success',
              timer: 2500,
              confirmButtonColor: 'green',
            }).then(() => window.location.reload());
          },
          error: (error) => {
            Swal.fire({
              title: 'Error al descartar ticket',
              text: error,
              target: document.getElementById('my_modal_4')!,
              icon: 'error',
            });
            console.error(error);
          },
        });

      }
    });
  }
}
