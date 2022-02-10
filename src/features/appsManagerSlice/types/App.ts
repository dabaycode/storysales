export interface App {
  id: string;
  name?: string;
  groupView?: string;
  sdkToken?: string;
  iosAppId?: string;
  settings?: any;
  androidAppId?: string;
  settingAndroid?: any;
  settingIos?: any;
  share?: boolean;
}
