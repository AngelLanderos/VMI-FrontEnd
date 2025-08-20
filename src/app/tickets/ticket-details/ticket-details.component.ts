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
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { TicketsService } from '../../services/tickets.service';
import { AuthService } from '../../services/auth.service';

import { DeleteTicketComponent } from '../delete-ticket/delete-ticket.component';
import { NewTicketCorrectionComponent } from '../new-ticket-correction/new-ticket-correction.component';
import { NewTicketComponent } from '../new-ticket/new-ticket.component';

import {
  TicketComment,
  newTicketParams,
  Status,
  Ticket,
  User,
} from '../../interface/TicketInterfaces';

import { TextStatusPipe } from '../../pipes/textStatus.pipe';
import { TextPriorityPipe } from '../../pipes/textPriority.pipe';
import { ComentTypeTextPipe } from '../../pipes/comentTypeText.pipe';
import { CommentTypeColorPipe } from '../../pipes/commentTypeColor.pipe';
import { AlertHelper } from '../../helpers/alert.helper';
import Swal from 'sweetalert2';

import { forkJoin } from 'rxjs';

@Component({
  selector: 'ticket-details',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    DeleteTicketComponent,
    NewTicketCorrectionComponent,
    NewTicketComponent,
    CommentTypeColorPipe,
    TextStatusPipe,
    ComentTypeTextPipe,
    TextPriorityPipe
  ],
  templateUrl: './ticket-details.component.html',
})
export class TicketDetailsComponent {

  ngOnInit(){
    this.authService.getUsers({area:'dev'}).subscribe({
      next: (res) => {
        this.devUsers.set(res);
      },
      error: (error) => {

      }
    })
  }


  private authService = inject(AuthService);
  private ticketService = inject(TicketsService);
  private fb = inject(FormBuilder);

  currentTicket = input.required<Ticket>();

  devUsers = signal<User[]>([]);
  userInformation = signal<User>(this.authService.getUserInfo());
  actionInformation = signal({})

  comments = computed((): TicketComment[] => this.currentTicket().comments);
  currentStaus = computed((): string => this.currentTicket().status);
  isUser = computed(() =>
    this.userInformation().rol === 'user' ? true : false
  );
  isAreaManager = computed(() =>
    this.userInformation().rol === 'manager' ? true : false
  );
  isDevUser = computed(() =>
    this.userInformation().rol === 'devStaff' ||
    this.userInformation().rol === 'devManager'
      ? true
      : false
  );

  ticketForm = this.fb.group({
    priority: ['', Validators.required],
    assignedTo: ['', Validators.required],
    comment: ['', [Validators.required, Validators.minLength(10)]],
  });

  priority: string[] = ['Low', 'Medium', 'High'];

  @ViewChild('modalRef') modalRef!: ElementRef<HTMLDialogElement>;

  /***************************************************************************************************************************************************/

  openModal() {
    this.modalRef.nativeElement.showModal();
  }

  closeModal() {
    this.modalRef.nativeElement.close();
  }

  assignTicket(newStatus: string, notificationText: string) {

    let newComment: TicketComment = {
      author: this.userInformation().username,
      message: this.ticketForm.controls['comment'].value!,
      createdAt: new Date(),
      commentType: 'asignation',
    };

    let params: newTicketParams = {
      newPriority: this.ticketForm.controls['priority'].value!,
      newComment,
      newStatus,
      newResponsable: this.ticketForm.controls['assignedTo'].value!,
      descripctionFilter: this.currentTicket().description,
    };

    Swal.fire({
      title: 'Actualización de solicitud',
      target: document.getElementById('my_modal_2')!,
      text: notificationText,
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: 'green',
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
              confirmButtonColor: 'green',
              timer: 3000,
            }).then((res) => {
              window.location.reload();
            });
          },
          error: (error) => {
            Swal.fire({
              title: 'Error',
              icon: 'error',
              target: document.getElementById('my_modal_2')!,
            });
          },
        });

        console.log({ params });
      }
    });
  }

  updateTicketStatus(
    title: string,
    text: string,
    newStatus: Status,
    commentType: string
  ) {
    let newComment: TicketComment = {
      author: this.userInformation().username,
      message: this.ticketForm.controls['comment'].value!,
      createdAt: new Date(),
      commentType,
    };

    /**Al confirmar la acción, el usuario confirma su satisfacción con la resolución del ticket. ¿Esta seguro?' */
    Swal.fire({
      title,
      text,
      icon: 'question',
      target: document.getElementById('my_modal_2'),
      confirmButtonColor: 'green',
      confirmButtonText: 'Confirmar',
      showCancelButton: true,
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
            newStatus
          ),
        }).subscribe({
          next: (results) => {
            console.log('Resultados', results);
            Swal.fire({
              title: 'Correción actualizado correctamente',
              target: document.getElementById('my_modal_2')!,
              icon: 'success',
              timer: 2500,
              confirmButtonColor: 'green',
            }).then(() => window.location.reload());
          },
          error: (error) => {
            Swal.fire({
              title: 'Error al corregir ticket',
              text: error,
              target: document.getElementById('my_modal_2')!,
              icon: 'error',
            });
            console.error(error);
          },
        });
      }
    });
  }

  resolvedTicket(message: string, commentType: string, newStatus: Status) {
    const newComment: TicketComment = {
      author: this.userInformation().username,
      message,
      createdAt: new Date(),
      commentType,
    };

    Swal.fire({
      title: 'Marcar como resuelto',
      text: 'Se registrara el ticket nuevamente como resuelto',
      icon: 'question',
      confirmButtonColor: 'green',
      target: document.getElementById('my_modal_2'),
      cancelButtonColor: 'grey',
      confirmButtonText: 'Confirmar',
      cancelButtonText: 'Cancelar',
    }).then((res) => {
      if (!res.isConfirmed) return;

      forkJoin({
        comment: this.ticketService.addComment(
          this.currentTicket().title,
          newComment
        ),
        status: this.ticketService.updateTicketStatus(
          this.currentTicket().title,
          newStatus
        ),
      }).subscribe({
        next: (results) => {
          console.log('Resultados', results);
          Swal.fire(
            'Éxito',
            'Ticket actualizado correctamente',
            'success'
          ).then(() => window.location.reload());
        },
        error: (error) => {
          Swal.fire(
            'Error',
            'Ocurrió un error al actualizar el ticket',
            'error'
          );
          console.error(error);
        },
      });
    });
  }

  addComment() {
    Swal.fire({
      title: 'Agregar comentario',
      target: document.getElementById('my_modal_2')!,
      text: 'Se agregara un nuevo comentario al ticket',
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: 'black',
      confirmButtonText: 'Confirmar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {});
  }
}
