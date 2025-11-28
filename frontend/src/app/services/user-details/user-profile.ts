import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Profile } from '../../models/fuelmate.types';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserProfile {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8081/api/fuelmate/auth';
  saveProfile(profile: Profile): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/add`, profile);
  }
  getUserDetails(keycloakId: string): Observable<Profile> {
    return this.http.get<Profile>(`${this.apiUrl}/details?keycloakId=${keycloakId}`);
  }
}
