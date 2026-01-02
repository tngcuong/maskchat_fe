import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from './store/state';
import * as AuthActions from '../app/store/actions/authAction';
import { googleLogin } from './models/auth/googleLogin';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})


export class AppComponent implements OnInit {
  protected readonly title = signal('maskchat');

  constructor(private store: Store<AppState>) {
  }

  ngOnInit() {
    if (typeof window !== 'undefined') {
      window.addEventListener("message", (event) => {
        if (event.data?.type !== "google-login-success") return;

        this.store.dispatch(AuthActions.loginSuccess({
          data: {
            userName: event.data.fullName,
            email: event.data.email,
            avatarUrl: event.data.avatar,
            token: event.data.token
          }
        }));
      });
    }
  }
}
