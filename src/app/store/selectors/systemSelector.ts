import { createSelector, createFeatureSelector } from '@ngrx/store';
import { AuthState } from '../reducers/authReducer';

export const selectAuthState = createFeatureSelector<AuthState>('auth');

export const selectAuthInfo = createSelector(
  selectAuthState,
  (state) => ({
    isLoading: state.isLoading,
    isLogined: state.isLoggedIn,
    token: state.token
  })
);
