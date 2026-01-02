import { createReducer, on } from '@ngrx/store';
import * as AppActions from '../actions/appAction';

export interface AppSubState {
    language: string;
    started: boolean;
    isLoading: boolean;
}

export const initialState: AppSubState = {
    language: 'vi',
    started: false,
    isLoading: false
};

export const appReducer = createReducer(
    initialState,
    on(AppActions.setLanguage, (state, { language }) => ({
        ...state,
        language: language
    })),

    on(AppActions.appStartUpComplete, (state) => ({
        ...state,
        started: true
    })),

    on(AppActions.setLoading, (state) => ({
        ...state,
        isLoading: state.isLoading
    }))

    
);

export const appReducers = {
    app: appReducer,
};