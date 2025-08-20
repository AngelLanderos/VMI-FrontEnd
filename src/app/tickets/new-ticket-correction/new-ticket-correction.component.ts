import { Component, inject, input, signal } from '@angular/core';
import { TicketsService } from '../../services/tickets.service';
import Swal from 'sweetalert2';
import { Ticket, TicketComment } from '../../interface/TicketInterfaces';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'new-ticket-correction',
  imports: [],
  templateUrl: './new-ticket-correction.component.html',
})
export class NewTicketCorrectionComponent {
  private username = localStorage.getItem('username') ?? '';

  currentTicket = input.required<Ticket>();
  correctionComment = signal<string>('');
  ticketService = inject(TicketsService);

  correctionRequest() {
    const newComment: TicketComment = {
      author: this.username,
      message: this.correctionComment(),
      createdAt: new Date(),
      commentType: 'correction',
    };

    Swal.fire({
      title: 'Confirmación de correción',
      icon: 'warning',
      text: '¿Esta seguro que quiere solicitar esta correción?',
      target: document.getElementById('my_modal_4')!,
      showCancelButton: true,
      confirmButtonColor: '#facc15',
      cancelButtonColor: '#a1a1a1',
      confirmButtonText: 'Descartar',
      cancelButtonText: 'Cancelar',
    }).then((res) => {
      if (res.isConfirmed) {


          forkJoin({
                comment: this.ticketService.addComment(
                  this.currentTicket().title,
                  newComment
                ),
                status: this.ticketService.updateTicketStatus(
                  this.currentTicket().title,
                  'On rework'
                )
            }).subscribe({
                next: (results) => {
                  console.log('Resultados', results);
                  Swal.fire({
                title: 'Correción solicitada correctamente',
                target: document.getElementById('my_modal_4')!,
                icon: 'success',
                timer: 2500,
                confirmButtonColor: 'green',
              }).then(() => window.location.reload());
                },
                error: (error) => {
                  Swal.fire({
                title: 'Error al solicitar correción',
                text: error,
                target: document.getElementById('my_modal_4')!,
                icon: 'error'
                });
                  console.error(error);
                },
              });

      }
    });
  }
}
