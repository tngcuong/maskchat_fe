import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AppState } from '../../store/state';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { LoaderComponent } from '../../shared/custom-loader/custom-loader';
import { User } from '../../models/auth/user';
import * as AuthActions from '../../store/actions/authAction';
import * as AppActions from '../../store/actions/appAction';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, LoaderComponent],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  isLoading$: Observable<boolean>;

  constructor(private store: Store<AppState>) {
    this.isLoading$ = this.store.select(state => state.auth.isLoading);
  }

  ngOnInit(): void {
      this.store.dispatch(AppActions.setLoading({ isloading: false }));
      this.isLoading$ = this.store.select(state => state.app.isLoading);
  }

  handleRegisterInternal() {
    this.store.dispatch(AuthActions.registerExternalStart('av', 'state123'));
  }

  handleLoginGoogle() {
    this.store.dispatch(AuthActions.registerExternalStart('av', 'state123'));
  }
}
