import { Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AlertHelper } from '../../helpers/alert.helper';
import Swal from 'sweetalert2';
import { AuthService } from '../../services/auth.service';
import { User } from '../../interface/TicketInterfaces';
import { RolNamePipe } from '../../pipes/rolName.pipe';
import { EditUserComponent } from '../edit-user/edit-user.component';

@Component({
  selector: 'app-user-managment',
  imports: [ReactiveFormsModule, RolNamePipe, EditUserComponent],
  templateUrl: './user-managment.component.html',
})
export class UserManagmentComponent {
  private fb = inject(FormBuilder);
  private userService = inject(AuthService);

  private emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
  users = signal<User[]>([]);
  currentUser = signal<User>({
    username: '',
    email: '',
    password: '',
    area: '',
    rol: '',
    employeeId: 0,
    isNewUser: false
  });

  roles: string[] = ['user', 'devStaff', 'manager', 'devManager'];
  areas: string[] = ['dev', 'RPK', 'LC', 'Retoño', 'Texas'];

  usersEffect = effect(() => {
    this.userService.getUsers({}).subscribe({
      next: (res) => {
        this.users.set(res);
      },
    });
  });

  userForm = this.fb.group({
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.pattern(this.emailPattern)]],
    area: ['', Validators.required],
    rol: ['', Validators.required],
    employeeId: [0, Validators.required],
  });

  createUser() {
    AlertHelper.confirm(
      'Creación de usuario',
      'Confirmación de creación de nuevo usuario',
      'question',
      'green',
      'gray'
    ).then((res) => {
      if (res.isConfirmed) {
        let newUser: User = {
          username: this.userForm.controls['username'].value!,
          email: this.userForm.controls['email'].value!,
          password: '',
          area: this.userForm.controls['area'].value!,
          rol: this.userForm.controls['rol'].value!,
          employeeId: this.userForm.controls['employeeId'].value!,
          isNewUser: true
        };

        console.log(newUser);

        this.userService.createUser(newUser).subscribe({
          next: (res) => {
            AlertHelper.success(
              'Usuario creado correctamente',
              'Contraseña de acceso mandada por correo',
              2500,
              'success',
              'green'
            ).then((res) => {
              if (res.dismiss || res.isConfirmed) {
                window.location.reload();
              }
            });
          },
          error: (error) => {
            AlertHelper.error(
              'Error creando usuario',
              'Algo salio mal creando el usuario',
              'error',
              'red'
            );
          },
        });
      }
    });
  }

  deleteUser(employeeId: number) {
    AlertHelper.confirm('Eliminar usuario','¿Esta seguro de querer eliminar el usuario?','warning','red','gray')
    .then(res => {
      if(res.isConfirmed){
        this.userService.deleteUser(employeeId).subscribe({
          next: (res) => {
            AlertHelper.success('Usuario eliminado con exíto','',2500,'success','green')
            .then((res) => {
              if (res.dismiss || res.isConfirmed) {
                window.location.reload();
              }
            })
          },
          error: (error) => {
            AlertHelper.error('Error al eliminar el usuario','Algo salio mal al eliminar el usuario','error','green');
          }
        })
      }
    })

  }
  editUser() {

  }
}
