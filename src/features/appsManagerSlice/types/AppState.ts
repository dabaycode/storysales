import { WidgetContentType } from '@features/stories';
import { GoogleFont } from '@features/stories/editorSettings/components/SettingsFontSelector/SettingsFontSelector';
import { App } from './App';

export type SettingsType = {
  isShowMockup: boolean;
  groupView: {
    ios: string;
    android: string;
    react: string;
    web: string;
  };
  fonts: GoogleFont[];
  defaultWidgetsContent: {
    [key: string]: Partial<WidgetContentType>;
  };
};

export type LocaleType = {
  name: string;
  icon: string;
  shortName: string;
};

export type SavingStatus = 'not_saved' | 'saving' | 'saved';
export interface AppState {
  appsList: App[];
  isFirstUsing?: boolean;
  currentLocale?: string;
  appLocalization: App['appLocalization'];
  current: App['id'] | null;
  title: string;
  status: string;
  savingStatus: SavingStatus;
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
  localization: App['appLocalization'];
}
