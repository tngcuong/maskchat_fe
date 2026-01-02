
import { createAction, props } from '@ngrx/store';
import { ActionTypes } from './actionTypes';
import { User } from '../../models/auth/user';
import { googleLogin } from '../../models/auth/googleLogin';

export const loginStart = createAction(
  ActionTypes.ACCOUNT_LOGIN_START,
  props<{ userName: string, passWord: string }>()
);

export const loginSuccess = createAction(
  ActionTypes.ACCOUNT_LOGIN_SUCCESS,
  props<{ data: googleLogin }>()
);

export const loginFailed = createAction(
  ActionTypes.ACCOUNT_LOGIN_FAIL,
  props<{ language: string }>()
);

export const registerExternalStart = createAction(
  ActionTypes.REGISTER_GG_START,
  (redirect: string, state: string) => ({ redirect, state })
);

export const registerExternalSuccess = createAction(
  ActionTypes.REGISTER_GG_SUCCESS,
  props<{ notify: string }>()
);

export const registerExternalFailed = createAction(
  ActionTypes.REGISTER_GG_FAILDED,
  props<{ error: any }>()
);



export const appStartUpComplete = createAction(ActionTypes.APP_START_UP_COMPLETE);
