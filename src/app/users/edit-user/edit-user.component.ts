import { Component, inject, input, signal } from '@angular/core';
import { User } from '../../interface/TicketInterfaces';
import { RolNamePipe } from '../../pipes/rolName.pipe';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AlertHelper } from '../../helpers/alert.helper';
import { AuthService } from '../../services/auth.service';

import Swal from 'sweetalert2';

@Component({
  selector: 'edit-user',
  imports: [RolNamePipe, ReactiveFormsModule],
  templateUrl: './edit-user.component.html',
})
export class EditUserComponent {
  fb = inject(FormBuilder);
  authService = inject(AuthService);

  currentUser = input.required<User>({});

  roles: string[] = ['user', 'devStaff', 'manager', 'devManager'];
  areas: string[] = ['Desarollo', 'RPK', 'LC', 'Retoño', 'Texas'];

  editUserForm = this.fb.group({
    username: ['', Validators.required],
    email: ['', Validators.required],
    area: ['', Validators.required],
    rol: ['', Validators.required],
  });

  editUser() {
    console.log(this.currentUser());
    console.log(this.editUserForm.value);

    Swal.fire({
      title: 'Confirmación de modificación',
      text: '¿Esta seguro que quiere modificar el usuario?',
      icon: 'question',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: 'grey',
      target: document.getElementById('my_modal_7'),
    }).then((res) => {
      if (res.isConfirmed) {
        this.authService
          .updateUser(this.currentUser().employeeId, this.editUserForm.value)
          .subscribe({
            next: (res) => {
              Swal.fire({
                title: 'Exito',
                text: 'Usuario actualizado correctamente',
                icon: 'success',
                confirmButtonColor: '#ef4444',
                confirmButtonText: 'Confirmar',
                cancelButtonColor: 'gray',
                target: document.getElementById('my_modal_7'),
              });
            },
            error: (error) => {},
          });
      }
    });
  }
}
