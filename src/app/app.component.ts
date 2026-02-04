import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { AuthService } from './services/auth.service';
import { UserStoreService } from './services/user-store.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'VMI';

  private authService = inject(AuthService);
  private userStore = inject(UserStoreService);
  private router = inject(Router);
  isSessionReady : boolean = false;

  ngOnInit() {
  this.authService.initSession().subscribe({
    next: user => {
      console.log(user);
      this.userStore.setUser(user);
      this.isSessionReady = true;
    },
    error: () => {
      this.isSessionReady = true;
    }
  });
}


}
