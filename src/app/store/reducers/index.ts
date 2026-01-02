import { ActionReducer, ActionReducerMap, MetaReducer } from '@ngrx/store';
import { AppState } from '../state';
import { appReducer } from './appReducer';
import { authReducer } from './authReducer';


import { localStorageSync } from 'ngrx-store-localstorage';

export const reducers: ActionReducerMap<AppState> = {
  app: appReducer,
  auth: authReducer
};

export function localStorageSyncReducer(reducer: ActionReducer<any>): ActionReducer<any> {
  return function (state, action) {
    if (typeof window === 'undefined') {
      return reducer(state, action);
    }

    return localStorageSync({
      keys: ['auth'],
      rehydrate: true
    })(reducer)(state, action);
  };
}

export const metaReducers: MetaReducer[] = [localStorageSyncReducer];
