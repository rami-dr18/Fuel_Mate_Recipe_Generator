import { createAuthGuard, AuthGuardData } from 'keycloak-angular';
import { ActivatedRouteSnapshot, RouterStateSnapshot, Router, UrlTree } from '@angular/router';
import { inject } from '@angular/core';

const isAccessAllowed = async (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
  authData: AuthGuardData
): Promise<boolean | UrlTree> => {
  if (!authData.authenticated) {
    return inject(Router).parseUrl('/login');
  }
  // Add role checks or other logic here if needed
  return true;
};

export const authGuard = createAuthGuard(isAccessAllowed);
