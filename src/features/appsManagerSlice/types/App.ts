import { CollabaratorRole } from '@features/collaborators';
import { UserPlan, UserSubscriptionStatus } from '@features/user/types';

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
  ownerId: string;
  userSubscriptionStatus: UserSubscriptionStatus;
  userPlan: UserPlan;
  collaboratorRole: CollabaratorRole;
}
