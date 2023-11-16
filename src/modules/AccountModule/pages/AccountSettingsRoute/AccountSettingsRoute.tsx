import React from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState } from '@store';
import { Tabs, TabType } from '@components';
import { AccountSettingsTab } from './components/AccountSettingsTab/AccountSettingsTab';
import { PlansTab } from './components/PlansTab/PlansTab';
import './AccountSettingsRoute.scss';

const b = block('AccountSettingsRoute');

export const AccountSettingsRoute: React.FC = () => {
  const { tab } = useParams<{ tab: 'settings' | 'plans' }>();
  const userEmail = useSelector((state: RootState) => state.user.user.email);

  const { t } = useTranslation();

  const tabsItems: TabType[] = [
    {
      id: 'settings',
      title: t('user.accountSettings'),
      component: AccountSettingsTab
    },
    {
      id: 'plans',
      title: t('user.plans'),
      component: PlansTab
    },
    {
      id: 'billing',
      title: t('user.billing'),
      link: `https://billing.stripe.com/p/login/dR6dSM0oh0DBaha8ww?prefilled_email=${userEmail}`
    }
  ];

  return (
    <div className={b()}>
      <div className={b('tabs')}>
        <Tabs initialTabId={tab} tabs={tabsItems} />
      </div>
    </div>
  );
};
