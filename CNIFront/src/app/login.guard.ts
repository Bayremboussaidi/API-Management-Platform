import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "./services/auth.service";
import { map } from "rxjs";

export const loginGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  return authService.getLoggedInUser().pipe(
    map((user) => {
      if (user) return true;
      return router.parseUrl("/login");
    })
  );
};
