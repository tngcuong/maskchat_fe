import { createSelector, createFeatureSelector } from '@ngrx/store';
import { AppSubState } from '../reducers/appReducer';

export const selectAppState = createFeatureSelector<AppSubState>('app');

export const selectLanguage = createSelector(
  selectAppState,
  (state) => state.language
);
