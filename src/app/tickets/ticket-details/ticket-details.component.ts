import {
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  ViewChild,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TicketsService } from '../../services/tickets.service';
import { newTicketParams, Ticket, User } from '../../interface/TicketInterfaces';
import { CommonModule } from '@angular/common';
import { DeleteTicketComponent } from '../delete-ticket/delete-ticket.component';
import Swal from 'sweetalert2'
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'ticket-details',
  imports: [ReactiveFormsModule, CommonModule, DeleteTicketComponent],
  templateUrl: './ticket-details.component.html',
})
export class TicketDetailsComponent {

  currentTicket = input.required<Ticket>();
  authService = inject(AuthService);
    userInformation = signal<User>(this.authService.getUserInfo());

  status: string[] = [
    'Open',
    'In Progress',
    'Resolved',
    'Closed',
    'Rejected',
    'Canceled',
  ];
  priority: string[] = ['Low', 'Medium', 'High'];
  // comments: string[] = ['','','','','','','','',''];
  comments: string[] = [];
  isDeletingComment = signal<boolean>(false);
  canCompleteTicket = signal<boolean>(false);

  isUser = computed(() =>
    this.userInformation().rol === 'user' ? true : false
  )

  canCompleteTicketEffect = effect(() => {
    if(this.currentTicket().status === 'On Progress' && !this.isUser()){
      this.canCompleteTicket.set(true);
    }
  });

  private ticketService = inject(TicketsService);
  private fb = inject(FormBuilder);



  @ViewChild('modalRef') modalRef!: ElementRef<HTMLDialogElement>;

  ngOnInit() {

  }

  ticketForm = this.fb.group({
    priority: ['', Validators.required],
    assignedTo: ['', Validators.required],
    comment: ['', [Validators.required, Validators.minLength(10)]],
  });

  openModal() {
    this.modalRef.nativeElement.showModal();
  }

  closeModal() {
    this.modalRef.nativeElement.close();
  }

  updateTicket() {

    let newStatus : string,notificationText : string, params : newTicketParams;

      if (this.canCompleteTicket()) {
        newStatus = 'Resolved';
        notificationText = '¿Está seguro que quiere completar la solicitud?';

        params = {
          newPriority: this.currentTicket().priority,
          newComment: this.ticketForm.controls['comment'].value!,
          newStatus,
          newResponsable: this.currentTicket().assignedTo,
          descripctionFilter: this.currentTicket().description
        };

      } else {
        newStatus = 'On Progress';
        notificationText = '¿Está seguro que quiere modificar la solicitud?';

        params = {
          newPriority: this.ticketForm.controls['priority'].value!,
          newComment: this.ticketForm.controls['comment'].value!,
          newStatus,
          newResponsable: this.ticketForm.controls['assignedTo'].value!,
          descripctionFilter: this.currentTicket().description
        };
      }

    Swal.fire({
      title: 'Actualización de solicitud',
      target: document.getElementById('my_modal_2')!,
      text: notificationText,
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: 'black',
      confirmButtonText: 'Confirmar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        //TODO: Actualizar estatus, comentario, prioridad, responsable, updatedAt

        this.ticketService.updateTicket(params).subscribe({
          next: (res) => {
            Swal.fire({
              title: 'Ticket actualizado correctamente',
              target: document.getElementById('my_modal_2')!,
              icon: 'success',
              timer: 3000
            }).then(
              (res) => {

                window.location.reload();
              }
            )
          },
          error: (error) => {
            console.log(error);
          }

        })

        console.log({ params });
      }
    });
  }
}
