import { Component, computed, inject, input, signal } from '@angular/core';
import { RouteInfo } from '../../interface/Interfaces';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { UserStoreService } from '../../services/user-store.service';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  private userStore = inject(UserStoreService);

  currentUserName = input.required();
  currentCustomer = signal([]);
  router = inject(Router);

  ngOnInit() {
    let customer = localStorage.getItem('customer') ?? '';
    this.currentCustomer.set(JSON.parse(customer));
  }
}
