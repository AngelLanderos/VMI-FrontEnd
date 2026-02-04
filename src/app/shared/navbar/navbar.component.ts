import { Component, computed, inject, input } from '@angular/core';
import { RouteInfo } from '../../interface/Interfaces';
import { Router } from '@angular/router';
import Swal from 'sweetalert2'
import { UserStoreService } from '../../services/user-store.service';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.component.html',
})

export class NavbarComponent {

  private userStore = inject(UserStoreService);

  currentUserName = input.required();
  currentCustomer = computed(() => this.userStore.user()?.customer!);
  router = inject(Router);

  ngOnInit(){

  }

}
