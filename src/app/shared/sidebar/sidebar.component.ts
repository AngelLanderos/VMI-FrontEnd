import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
})
export class Sidebar {

  private router = inject(Router);

  signOut(){

    Swal.fire({
      title: 'Log out?',
      text: '',
      icon: 'question',
      showConfirmButton: true,
      confirmButtonColor:'#065f46',
      confirmButtonText: 'Confirm',
      showCancelButton: true,
      cancelButtonColor: '#a42a2a',
      cancelButtonText: 'Cancel'
    }).then((res) => {
      if(res.isConfirmed){

        localStorage.clear();
        this.router.navigate(['/login']);
      }
    });
  };

 }
