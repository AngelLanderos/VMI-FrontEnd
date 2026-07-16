import { HttpClient } from '@angular/common/http';
import { Component, inject, Input, signal } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { LandingService } from '../../../services/Landing.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'update-landing',
  imports: [],
  templateUrl: './updateLanding.html',
})
export class UpdateLanding {
  private fb = inject(FormBuilder);
  private landingService = inject(LandingService);

  @Input({ required: true }) landingId!: string;
  @Input({ required: true }) stageIndex!: number;
  @Input({ required: true }) stageName!: string;

  isLoading = signal(false);
  updateDate = signal<string>('');

  /** 🔹 Form tipado correctamente */
  form = this.fb.group({
    files: new FormControl<File[] | null>(null),
    updateDate: new FormControl<Date | null>(new Date()),
  });

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;

    this.form.patchValue({
      files: Array.from(input.files),
    });
  }

  submit() {
    const formData = new FormData();
    const files = this.form.value.files;

    if (files?.length) {
      files.forEach((file: File) => {
        formData.append('files', file);
      });
    }

    let parseDate = new Date(this.updateDate());

    formData.append('confirmationDate', parseDate.toISOString());

    Swal.fire({
      title: 'Confirmation',
      icon: 'question',
      text: 'Confirm and move to the next stage?',
      showConfirmButton: true,
      showCancelButton: true,
      cancelButtonColor: '#a42a2a',
      confirmButtonColor: '#166534',
      target: document.getElementById('my_modal_1'),
    }).then((res) => {
      if (!res.isConfirmed) return;

      this.isLoading.set(true);

      this.landingService
        .updateLanding(this.landingId, this.stageIndex, formData)
        .subscribe({
          next: () => {
            Swal.fire({
              icon: 'success',
              title: 'Stage updated',
              text: 'The stage was successfully confirmed',
              timer: 1500,
              showConfirmButton: false,
              target: document.getElementById('my_modal_1'),
            }).then(() => {
              window.location.reload();
            });
          },
          error: (err) => {
            console.error(err);
            this.isLoading.set(false);

            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'Failed to update stage. Please try again.',
              target: document.getElementById('my_modal_1'),
            });
          },
        });
    });
  }
}
