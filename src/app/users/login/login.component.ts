import { FormUtils } from './../../utilities/forms.utilities';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { passwordMatchValidator } from '../../utilities/ticket.utilities';
import { AlertHelper } from '../../helpers/alert.helper';
import Swal from 'sweetalert2';
import { UserStoreService } from '../../services/user-store.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';

  formUtils = FormUtils;
  authService = inject(AuthService);
  userStore = inject(UserStoreService);

  // notUserAssosiatedToEmail = signal<boolean>(false);
  notUserAssosiatedToEmail = signal<boolean>(false);
  notFoundUser = signal<boolean>(false);
  isWrongPassword = signal<boolean>(false);
  showChangePasswordModal = signal<boolean>(false);
  showForgetPasswordModal = signal<boolean>(false);
  isValidEmail = signal<boolean>(false);

  randomPassword = signal<string>('');
  forgetPasswordModalMessage = signal<string>('');

  loginForm = this.fb.group({
    email: ['', Validators.required],
    password: ['', Validators.required],
  });

  newPasswordForm = this.fb.group(
    {
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
    },
    {
      validators: passwordMatchValidator('newPassword', 'confirmPassword'),
    },
  );

  recoveryPasswordForm = this.fb.group({
    recoveryEmail: [
      '',
      [Validators.required, Validators.pattern(this.emailPattern)],
    ],
    recoveryPassword: ['', []],
  });

  saveNewPassword() {
    this.authService
      .updatePassword(
        this.newPasswordForm.controls['newPassword'].value!,
        this.loginForm.controls['email'].value!,
      )
      .subscribe({
        next: (res) => {
          AlertHelper.success(
            'Password updated successfully',
            'Use this new password to access the system',
            3000,
            'success',
            '#ef4444',
          ).then((res) => {
            if (res.isConfirmed || res.isDismissed) {
              window.location.reload();
            }
          });
        },
        error: (res) => {
          AlertHelper.error(
            'Error actualizando la contraseña',
            'Error',
            'error',
            '#ef4444',
          );
        },
      });

    this.showChangePasswordModal.set(false); 
  }

  login() {
    this.notFoundUser.set(false);
    this.isWrongPassword.set(false);

    const email = this.loginForm.controls['email'].value!;
    const password = this.loginForm.controls['password'].value?.trim() ?? '';

    this.authService.login(email, password).subscribe({
      next: (res) => {
        if (res.isNewUser) {
          this.showChangePasswordModal.set(true);
          this.forgetPasswordModalMessage.set(
            'New user, please set the password you wish to use to access the system:',
          );
          return;
        }

        localStorage.setItem('token', res.token);
        localStorage.setItem('customer', JSON.stringify(res.customer));
        localStorage.setItem('tokenVMI', JSON.stringify(res.VMIToken));

        this.router.navigate(['/dashboard']);
      },

      error: (error) => {
        console.error(error);

        if (error.status === 404) {
          this.notFoundUser.set(true);
        }

        if (error.status === 400) {
          this.isWrongPassword.set(true);
        }
      },
    });
  }

  recoverPassword() {
    this.authService
      .recoverPassword(
        this.recoveryPasswordForm.controls['recoveryEmail'].value!,
      )
      .subscribe({
        next: (res) => {
          //  this.showForgetPasswordModal.set(false);
          this.notUserAssosiatedToEmail.set(false);
          this.isValidEmail.set(true);
          this.randomPassword.set(res.randomPassword);
        },
        error: (error) => {
          this.notUserAssosiatedToEmail.set(true);
        },
      });
  }

  validateRecoveryPassword() {
    if (
      this.recoveryPasswordForm.controls['recoveryPassword'].value! ==
      this.randomPassword()
    ) {
      this.showForgetPasswordModal.set(false);
      this.showChangePasswordModal.set(true);
    }

    return console.log('Error');
  }
  openChangePassword(message: string) {
    this.forgetPasswordModalMessage.set(message);
    this.showForgetPasswordModal.set(true);
  }

  closeForgetPasswordModal() {
    this.showForgetPasswordModal.set(false);
    this.isValidEmail.set(false);
    this.notUserAssosiatedToEmail.set(false);
    this.recoveryPasswordForm.reset();
  }
}
