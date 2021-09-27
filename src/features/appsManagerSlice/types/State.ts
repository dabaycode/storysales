import { App } from './App';

export interface State {
  appsList: App[];
  current: App['id'] | null;
  name: string;
  status: string;
  sdkToken: string;
}

export interface FormState {
  name: string;
  ios: string | null;
  android: string | null;
  sdkToken: string;
}
