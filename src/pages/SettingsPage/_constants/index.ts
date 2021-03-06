import { AccountsTabs } from '../_components/AccountsTabs';
// import { AppSettingsTab } from '../_components/AppSettingsTab';
import { TeamTab } from '../_components/TeamTab';
// import { TestDeviceTab } from '../_components/TestDeviceTab';

export const settingsPageTabs = [
  // { text: 'App Settings', id: '1', component: AppSettingsTab },
  { text: 'Team', id: 'team', component: TeamTab },
  { text: 'Accounts', id: 'accounts', component: AccountsTabs }
  // { text: 'Billing', id: '4', component: BillingComponent },
  // { text: 'Test device', id: '5', component: TestDeviceTab }
];
