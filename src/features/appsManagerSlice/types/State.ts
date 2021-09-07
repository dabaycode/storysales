import { App } from './App';

export interface State {
  appsList: App[];
  current: App['id'] | null;
  status: string;
}

export interface FormState {
  name: string;
  ios: string | null;
  android: string | null;
}
