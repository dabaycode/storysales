import React, { useState } from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { Tabs, TabType } from '@components';
import { OrderSummaryTab } from '../../components';
import './AppBillingRoute.scss';

const b = block('AppBillingRoute');

export const AppBillingRoute: React.FC = () => {
  const { appId } = useParams<{ appId: string; groupId: string }>();
  const userEmail = useSelector((state: RootState) => state.user.user.email);

  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  const tabsItems: TabType[] = [
    {
      id: 'summary',
      title: t('dashboard.billing.orderSummary'),
      component: OrderSummaryTab,
      props: {
        appId
      }
    },
    {
      id: 'billing',
      title: t('user.billing'),
      link: `${process.env.REACT_APP_STRIPE_BILLING_LINK}?prefilled_email=${userEmail}`
    }
  ];

  const [tabs, setTabs] = useState(tabsItems);

  return (
    <div className={b()}>
      <div className={b('tabs')}>
        <Tabs tabs={tabs} />
      </div>
    </div>
  );
};
