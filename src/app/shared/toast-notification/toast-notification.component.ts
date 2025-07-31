import { CommonModule } from '@angular/common';
import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'toast-notification',
  imports: [CommonModule],
  templateUrl: './toast-notification.component.html',
    styleUrls: ['./toast-notification.component.css'],
})

export class ToastNotificationComponent {

  isVisible = signal<boolean>(false);
  message = input.required<string>()

  ngOnInit(){
    this.isVisible.set(true);

    setTimeout(() => {
      this.isVisible.set(false);
    },2500);
  }

 }
