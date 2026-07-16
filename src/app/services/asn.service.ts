import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ASNForHOVOResponse } from '../interface/HOVO.interface';

@Injectable({
  providedIn: 'root',
})
export class AsnService {
  private http = inject(HttpClient);
  private apiUrl = 'https://wmsvantec.com.mx:3001/ASN';

  GetASNForHOVO(Token: String): Observable<ASNForHOVOResponse> {
    const httpHeaders: HttpHeaders = new HttpHeaders({
      Authorization: `Bearer ${Token}`,
    });

    return this.http.get<ASNForHOVOResponse>(`${this.apiUrl}/GetASNForHOVO`, {
      headers: httpHeaders,
    });
  }
}
