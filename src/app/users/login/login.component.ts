import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {

  fb = inject(FormBuilder);
  router = inject(Router);


  ngOnInit() {
  }

  authService = inject(AuthService);

  loginForm = this.fb.group({
    userName: ['', Validators.required],
    password: ['', Validators.required]
  });

  login(){

    const trimUserName = this.loginForm.controls['userName'].value?.trim() ?? '';

    this.authService.login(trimUserName!, this.loginForm.controls['password'].value ?? '').subscribe({
      next: (res) => {
        console.log({res});
        localStorage.setItem('token',res.token);
        localStorage.setItem('username',trimUserName);
        localStorage.setItem('rol',res.userFind.rol);
        localStorage.setItem('area',res.userFind.area);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        throw new Error(error)
      }
    })
  }
}
