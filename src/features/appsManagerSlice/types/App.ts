export interface App {
  id: string;
  name?: string;
  groupView?: string;
  sdkToken?: string;
  iosAppId?: string;
  androidAppId?: string;
  settingAndroid?: any;
  settingIos?: any;
  share?: boolean;
}
