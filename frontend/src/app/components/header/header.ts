import { Component, effect, inject, OnInit } from '@angular/core';
import Keycloak from 'keycloak-js';
import {
  HasRolesDirective,
  KEYCLOAK_EVENT_SIGNAL,
  KeycloakEventType,
  typeEventArgs,
  ReadyArgs,
} from 'keycloak-angular';
import { RouterModule } from '@angular/router';
import { Auth } from '../../services/auth/auth';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  private readonly authService = inject(Auth);
  authenticated = false;

  login() {
    this.authService.keycloakLogin();
  }
  logout() {
    this.authService.keycloakLogout();
  }
  register() {
    this.authService.keycloakRegister();
  }
  ngOnInit(): void {
    this.authenticated = this.authService.authenticated;
  }
}
