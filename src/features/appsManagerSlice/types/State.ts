import { GoogleFont } from '@features/stories/editorSettings/components/SettingsFontSelector/SettingsFontSelector';
import { App } from './App';

type SettingsType = {
  groupView: {
    ios: string;
    android: string;
    react: string;
    web: string;
  };
  fonts: GoogleFont[];
};

export type LocaleType = {
  name: string;
  icon: string;
  shortName: string;
};
export interface State {
  appsList: App[];
  currentLocale?: string;
  appLocalization: App['appLocalization'];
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
  localization: App['appLocalization'];
}
