export enum AppStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive'
}

export interface App {
  id: string;
  appLocalization?: any;
  title?: string;
  groupView?: string;
  sdkToken?: string;
  iosAppId?: string;
  settings?: any;
  androidAppId?: string;
  settingAndroid?: any;
  settingIos?: any;
  share?: boolean;
  status: AppStatus;
}
