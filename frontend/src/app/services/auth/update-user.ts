import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
export interface UserUpdate {
  username?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
}
@Injectable({
  providedIn: 'root',
})
export class UpdateUser {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8081/api/fuelmate/auth/update';
  updateUser(userId: string, userData: UserUpdate) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });
    return this.http.put(`${this.apiUrl}?keycloakId=${userId}`, userData, { headers });
  }
}
