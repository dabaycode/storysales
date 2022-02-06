import { App } from './App';

export interface State {
  groupView: string;
  appsList: App[];
  current: App['id'] | null;
  name: string;
  status: string;
  sdkToken: string;
  iosAppId?: string;
  androidAppId?: string;
  settingAndroid?: any;
  settingIos?: any;
  share?: boolean;
}

export interface FormState {
  name: string;
  ios: string | null;
  android: string | null;
  sdkToken: string;
}
