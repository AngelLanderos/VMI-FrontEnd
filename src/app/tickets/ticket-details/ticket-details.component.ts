import {
  Component,
  ElementRef,
  inject,
  input,
  signal,
  ViewChild,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { TicketsService } from '../../services/tickets.service';
import { Ticket } from '../../interface/TicketInterfaces';
import { CommonModule } from '@angular/common';
import { DeleteTicketComponent } from '../delete-ticket/delete-ticket.component';

@Component({
  selector: 'ticket-details',
  imports: [ReactiveFormsModule, CommonModule, DeleteTicketComponent],
  templateUrl: './ticket-details.component.html',
})
export class TicketDetailsComponent {
  currentTicket = input.required<Ticket>();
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

  private ticketService = inject(TicketsService);
  private fb = inject(FormBuilder);

  userRequesting: string = 'Lorena';
  userArea: string = 'Calidad';

  @ViewChild('modalRef') modalRef!: ElementRef<HTMLDialogElement>;

  ngOnInit() {
    console.log(this.currentTicket());
  }

  ticketForm = this.fb.group({
    title: [''],
    description: [''],
    priority: [''],
    assignedTo: [''],
    comment: ['']
  });

  openModal() {
    this.modalRef.nativeElement.showModal();
  }

  closeModal() {
    this.modalRef.nativeElement.close();
  }

  updateTicket() {
    // Swal.fire({
    //   title: 'Creación de nueva solicitud',
    //   text: '¿Está seguro que quiere crear una nueva solicitud?',
    //   icon: 'info',
    //   showCancelButton: true,
    //   confirmButtonColor: 'black',
    //   confirmButtonText: 'Confirmar',
    //   cancelButtonText: 'Cancelar'
    // }).then(result => {
    //   if (result.isConfirmed) {

    //   }
    // });
    console.log(this.ticketForm.value);

    const newTicket: Ticket = {
      title: this.ticketForm.controls['title'].value ?? '',
      description: this.ticketForm.controls['description'].value ?? '',
      status: 'Open',
      priority: 'Unassigned',
      createdBy: this.userRequesting,
      assignedTo: 'Pending',
      createdAt: new Date(),
      updatedAt: new Date(),
      comments: [],
      area: this.userArea,
    };

    this.ticketService.createNewTicket(newTicket).subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (error) => {
        console.log(error);
      },
    });

    console.log({ newTicket });
  }
}
