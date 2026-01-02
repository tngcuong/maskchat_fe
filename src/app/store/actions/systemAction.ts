import { createAction, props } from '@ngrx/store';
import { ActionTypes } from './actionTypes';

export const registerExternalFailed = createAction(
  ActionTypes.SET_LOADING,
  props<{ error: any }>()
);
