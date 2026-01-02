
import { createAction, props } from '@ngrx/store';
import { ActionTypes } from './actionTypes';


export const setLanguage = createAction(
  ActionTypes.CHANGE_LANGUAGE,
  props<{ language: string }>()
);

export const setLoading = createAction(
  ActionTypes.SET_LOADING,
  props<{ isloading: boolean }>()
);


export const appStartUpComplete = createAction(ActionTypes.APP_START_UP_COMPLETE);
