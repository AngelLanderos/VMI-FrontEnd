import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { ToastNotificationComponent } from '../../shared/toast-notification/toast-notification.component';
import { Sidebar } from "../../shared/sidebar/sidebar.component";
import { UserStoreService } from '../../services/user-store.service';

@Component({
  selector: 'app-dashboard',
  imports: [NavbarComponent, RouterOutlet, Sidebar],
  templateUrl: './dashboard.component.html',
})

export class DashboardComponent {

  username = signal('');
  showNotification = signal(false);
  userStore = inject(UserStoreService);

  ngOnInit(){

    this.username.set(this.userStore.user()?.username!);

    this.showNotification.set(true);

    setTimeout(() => {
      this.showNotification.set(false);
    },3000);

  };




}
