import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
  CreateJourney,
  LandingInterface,
  LandingPartNumberResponse,
} from '../interface/Interfaces';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LandingService {
  constructor() {}

  private http = inject(HttpClient);
  // private apiUrl = `https://wmsvantec.com.mx:3006/landing`;
  private apiUrl = 'http://localhost:3000/landing';

  createNewLanding(formData: FormData) {
    return this.http.post(`${this.apiUrl}/createLanding`, formData);
  }

  getLandings(customers: string[]): Observable<LandingInterface[]> {
    console.log(customers);
    return this.http.get<LandingInterface[]>(`${this.apiUrl}/getLandings`, {
      params: { customers },
    });
  }

  updateLanding(landingId: string, stageIndex: number, formData: FormData) {
    return this.http.post(
      `${this.apiUrl}/${encodeURIComponent(landingId)}/stage/${stageIndex}/confirm`,
      formData,
    );
  }

  getLandingPartNumberInformation(
    landingID: string,
  ): Observable<LandingPartNumberResponse[]> {
    return this.http.get<LandingPartNumberResponse[]>(
      `${this.apiUrl}/getLandingPartNumbers`,
      { params: { landingID } },
    );
  }
}
