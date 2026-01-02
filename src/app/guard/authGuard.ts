import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '../store/state';
import { Observable } from 'rxjs';
import { tap, take, map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class GuestGuard implements CanActivate {
  constructor(private store: Store<AppState>, private router: Router) {}

  canActivate(): Observable<boolean> {
    return this.store.select(state => state.auth.isLoggedIn).pipe(
      take(1),
      map(isLoggedIn => !isLoggedIn),
      tap(isGuest => {
        if (!isGuest) {
          this.router.navigate(['/']);
        }
      })
    );
  }
}
