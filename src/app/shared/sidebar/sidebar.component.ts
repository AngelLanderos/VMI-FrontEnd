import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import Swal from 'sweetalert2';
import { AuthService } from '../../services/auth.service';
import { UserStoreService } from '../../services/user-store.service';

@Component({
  selector: 'sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
})
export class Sidebar {
  private authService = inject(AuthService);
  private router = inject(Router);

  currentCustomer = signal<string[]>([]);
  isDONALDSONUser = computed(() =>
    this.currentCustomer().includes('DONALDSON'),
  );

  ngOnInit() {
    let customer = localStorage.getItem('customer') ?? '[]';
    this.currentCustomer.set(JSON.parse(customer));
  }

  signOut() {
    Swal.fire({
      title: 'Log out?',
      text: '',
      icon: 'question',
      showConfirmButton: true,
      confirmButtonColor: '#065f46',
      confirmButtonText: 'Confirm',
      showCancelButton: true,
      cancelButtonColor: '#a42a2a',
      cancelButtonText: 'Cancel',
    }).then((res) => {
      if (res.isConfirmed) {
        this.authService.logout();
        this.router.navigate(['/login']);
      }
    });
  }
}
