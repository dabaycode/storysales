import { CollabaratorRole } from '@features/collaborators';
import { AppPlan, UserSubscriptionStatus } from '@features/user/types';
import { AppSettings } from './AppState';

export enum AppStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive'
}

export interface AppBase {
  id: string;
  title: string;
  ownerId: string;
}

export interface App extends AppBase {
  appLocalization?: any;
  groupView?: string;
  sdkToken?: string;
  iosAppId?: string;
  settings?: AppSettings;
  androidAppId?: string;
  settingAndroid?: any;
  settingIos?: any;
  share?: boolean;
  status: AppStatus;
  userSubscriptionStatus: UserSubscriptionStatus;
  plan: AppPlan;
  priceId: string;
  collaboratorRole: CollabaratorRole;
}
