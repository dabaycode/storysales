import { GoogleFont } from '@features/stories/editorSettings/components/SettingsFontSelector/SettingsFontSelector';
import { App } from './App';

type SettingsType = {
  groupView: string;
  fonts: GoogleFont[];
};

type LocaleType = {
  name: string;
  icon: string;
  shortName: string;
};
export interface State {
  appsList: App[];
  current: App['id'] | null;
  name: string;
  status: string;
  sdkToken: string;
  iosAppId?: string;
  androidAppId?: string;
  settingAndroid?: any;
  settings: SettingsType;
  settingIos?: any;
  share?: boolean;
  locales?: LocaleType[];
}

export interface FormState {
  name: string;
  ios: string | null;
  android: string | null;
  sdkToken: string;
}
