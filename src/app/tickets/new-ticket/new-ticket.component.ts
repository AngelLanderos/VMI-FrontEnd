import { Component, ViewChild, ElementRef, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Ticket, User } from '../../interface/TicketInterfaces';

import { AuthService } from '../../services/auth.service';
import { TicketsService } from '../../services/tickets.service';

import Swal from 'sweetalert2';

@Component({
  selector: 'new-ticket',
  imports: [ReactiveFormsModule],
  templateUrl: './new-ticket.component.html',
})
export class NewTicketComponent {
  private ticketService = inject(TicketsService);
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);

  userInformation = signal<User>(this.authService.getUserInfo());

  @ViewChild('modalRef') modalRef!: ElementRef<HTMLDialogElement>;

  ticketForm = this.fb.group({
    title: ['',[Validators.required]],
    description: ['',[Validators.required, Validators.minLength(10)]],
  });

  openModal() {
    this.modalRef.nativeElement.showModal();
  }

  closeModal() {
    this.modalRef.nativeElement.close();
  }

  createTicket() {

    Swal.fire({
      title: 'Creación de nueva solicitud',
      target: document.getElementById('my_modal_1')!,
      text: '¿Está seguro que quiere crear una nueva solicitud?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#fb2c36',
      cancelButtonColor: '#a1a1a1',
      confirmButtonText: 'Confirmar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        const newTicket: Ticket = {
          title: this.ticketForm.controls['title'].value ?? '',
          description: this.ticketForm.controls['description'].value ?? '',
          status: 'Open',
          priority: 'Unassigned',
          createdBy: this.userInformation().username,
          assignedTo: 'Pending',
          createdAt: new Date(),
          updatedAt: new Date(),
          comments: [],
          area: this.userInformation().area,
        };

        this.ticketService.createNewTicket(newTicket).subscribe({
          next: (res) => {
            console.log(res);
            Swal.fire({
              title: 'Ticket creado con exito',
              target: document.getElementById('my_modal_1')!,
              icon: 'success',
              confirmButtonColor: 'green',
              confirmButtonText: 'Entendido'
            }).then((action) => {
              if (action.isConfirmed) {
                window.location.reload();
              }
            });
          },
          error: (error) => {
            console.log(error);
          },
        });
      }
    });
  }
}
