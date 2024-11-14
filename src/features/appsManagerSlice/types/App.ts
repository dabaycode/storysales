import { CollabaratorRole } from '@features/collaborators';
import { AppPlan, UserSubscriptionStatus } from '@features/user/types';
import { AppSettings } from './AppState';

export interface AppBase {
  id: string;
  title: string;
  storiesCount?: number;
  publishedStoriesCount?: number;
  ownerId: string;
}

export interface App extends AppBase {
  appLocalization?: any;
  sdkToken?: string;
  iosAppId?: string;
  settings?: AppSettings;
  domain?: string;
  androidAppId?: string;
  settingAndroid?: any;
  settingIos?: any;
  share?: boolean;
  isActive: boolean;
  plan: AppPlan;
  priceId: string;
  collaboratorRole: CollabaratorRole;
  subscriptionStatus?: UserSubscriptionStatus;
  subscriptionId?: string;
  trialStart?: number;
  trialEnd?: number;
  subscriptionStart?: number;
  subscriptionEnd?: number;
  isStartTrial?: boolean;
  collaboratorsCount?: number;
}
