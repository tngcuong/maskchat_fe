import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { from } from 'rxjs';
import axiosIntance from '../axios';
import { User } from '../models/auth/user';


@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) { }

  registerInternal(redirect: string, state: string): Observable<string> {
    return from(axiosIntance.get(`auth/google/login?redirect=a&state=123`).then(response => response.data));
  }
}
