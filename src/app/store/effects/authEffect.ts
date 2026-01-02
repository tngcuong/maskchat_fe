import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as authActions from '../actions/authAction';
import { tap, switchMap, map, catchError } from 'rxjs/operators';
import { AuthService } from '../../services/authService';
import { of } from 'rxjs';
import { log } from 'node:console';



@Injectable()
export class AuthEffects {
    registerInternal$;

    constructor(
        private actions$: Actions,
        private authService: AuthService

    ) {
        // Create the effect after actions$ is assigned to avoid runtime undefined access
        this.registerInternal$ = createEffect(() =>
            this.actions$.pipe(
                ofType(authActions.registerExternalStart),
                switchMap(({ redirect, state }) =>
                    this.authService.registerInternal(redirect, state).pipe(
                        tap(response => {
                            console.log(response);

                            if (response) {
                                let { message } = response as any;
                                const width = 500;
                                const height = 600;
                                const left = (window.innerWidth - width) / 2;
                                const top = (window.innerHeight - height) / 2;
                                window.open(message, '_blank', `width=${width},height=${height},left=${left},top=${top},toolbar=no,menubar=no,status=no,resizable=no,scrollbars=yes`);
                            }
                        }),

                        map(response =>
                            authActions.registerExternalSuccess({ notify: response })
                        ),
                        catchError(error =>
                            of(authActions.registerExternalFailed({ error }))
                        )
                    )
                )
            )
        );
    }
}
