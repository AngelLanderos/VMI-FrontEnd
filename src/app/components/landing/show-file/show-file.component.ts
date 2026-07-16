import { Component, effect, inject, input, signal } from '@angular/core';
import { FilesService } from '../../../services/files.service';
import { FileInterface } from '../../../interface/Interfaces';

@Component({
  selector: 'show-file',
  imports: [],
  templateUrl: './show-file.component.html',
})
export class ShowFileComponent {
  filesService = inject(FilesService);
  currentStageId = input.required<string>();
  currentLandingId = input.required<string>();
  currentFiles = signal<FileInterface[]>([]);

  stageFileEffect = effect(() => {
    this.filesService
      .getStageFiles(this.currentStageId(), this.currentLandingId())
      .subscribe({
        next: (res) => {
          this.currentFiles.set(res.files);
        },
        error: (error) => {
          throw new Error(error);
        },
      });
  });

  showFile(file: FileInterface) {
    const url = this.filesService.getFileUrl(file._id);
    window.open(url, '_blank');
  }

  downloadFile(file: FileInterface) {
    const url = this.filesService.getFileUrl(file._id);

    const link = document.createElement('a');
    link.href = url;
    link.download = file.originalName;
    link.click();
  }
}
