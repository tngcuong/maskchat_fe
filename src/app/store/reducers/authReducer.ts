import { createReducer, on } from '@ngrx/store';
import * as authAction from '../actions/authAction';

export interface AuthState {
    isLoggedIn: boolean;
    token?: string;
    fullName?: string;
    email?: string;
    avatarUrl?: string;
    isLoading: boolean;
    role: string;
}

export const initialState: AuthState = {
    isLoggedIn: false,
    token: "",
    fullName: "",
    email: "",
    avatarUrl: "",
    role: "",
    isLoading: false
};

export const authReducer = createReducer(
    initialState,
    on(authAction.registerExternalStart, (state) => ({
        ...state,
        isLoading: true
    })),

    on(authAction.registerExternalFailed, (state) => ({
        ...state,
        isLoading: false
    })),

    on(authAction.registerExternalSuccess, (state) => ({
        ...state,
        isLogined: true,
        isLoading: false
    })),

    on(authAction.loginSuccess, (state, { data }) => ({
        ...state,
        token: data.token,
        fullName: data.userName,
        email: data.email,
        avatarUrl: data.avatarUrl,
        isLoggedIn: true,
        isLoading: false
    }))
);

export const authReducers = {
    app: authReducer,
};