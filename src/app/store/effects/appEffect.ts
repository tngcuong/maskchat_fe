import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as AppActions from '../actions/appAction';
import { tap } from 'rxjs/operators';

@Injectable()
export class AppEffects {
  logLanguageChange$;
  setLoading$;
  constructor(private actions$: Actions) {
    // Create the effect after actions$ is assigned to avoid runtime undefined access
    this.logLanguageChange$ = createEffect(
      () =>
        this.actions$.pipe(
          ofType(AppActions.setLanguage),
          tap(({ language }) => {
            console.log('Language changed to:', language);
          })
        ),
      { dispatch: false }
    );

    this.setLoading$ = createEffect(
      () =>
        this.actions$.pipe(
          ofType(AppActions.setLoading),
          tap(({ isloading }) => {
            
          })
        ),
      { dispatch: false }
    );
  }
}
