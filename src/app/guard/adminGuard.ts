import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '../store/state';
import { Observable } from 'rxjs';
import { tap, take } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
    constructor(private store: Store<AppState>, private router: Router) { }

    canActivate(): Observable<boolean> {
        return this.store.select(state => state.auth.isLoggedIn).pipe(
            take(1),
            tap(isLoggedIn => {
                if (!isLoggedIn) {
                    this.router.navigate(['/login']);
                }
            })
        );
    }
}
