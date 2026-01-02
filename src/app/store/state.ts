import { AppSubState } from './reducers/appReducer';
import { AuthState } from './reducers/authReducer';

export interface AppState {
  app: AppSubState,
  auth: AuthState;
}
