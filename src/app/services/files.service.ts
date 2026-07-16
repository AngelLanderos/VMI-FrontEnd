import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FilesService {
  private http = inject(HttpClient);
  // private apiUrl = `https://wmsvantec.com.mx:3006/customer`;
  private apiUrl = `https://wmsvantec.com.mx:3006/landing`;

  getStageFiles(stageId: string, currentLandingId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/getStageFiles`, {
      params: { stageId, currentLandingId },
    });
  }

  getFileUrl(fileId: string) {
    return `${this.apiUrl}/getFile/${fileId}`;
  }

  uploadASNFile() {}

  createNewASNHovo() {}
}
