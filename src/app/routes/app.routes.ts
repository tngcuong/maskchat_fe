import { Routes } from '@angular/router';
import { Login } from '../containers/Login/login';
import { AppComponent } from '../app';

export const routes: Routes = [
     {
    path: '',
     component: AppComponent
    // children: [
    // //   { path: '', component: HomeComponent },
    // //   { path: 'dashboard', component: HomeComponent },

    // ]
  },
  {
    path: 'login',
    component: Login
  }

];
