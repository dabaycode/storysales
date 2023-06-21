import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ConfirmEmailModal } from '@modules/AuthModule/_components';
import { AddAppPage } from '@modules';
import { useFetchApps, useSelectApp, ChooseAppContainer } from '@features';
import { Header } from '@components';
import { useAuth } from '@hooks';
import { AppSideNav } from '../AppSideNav/AppSideNav';
import { RootState } from '../../../../store';
import './DashboardLayout.scss';

const b = block('DashboardLayout');

interface DashboardLayoutProps {
  children?: React.ReactNode;
  isNoRedirect?: boolean;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = (props) => {
  const { children, isNoRedirect } = props;
  const { appId } = useParams<{ appId: string }>();
  const userState = useSelector((store: RootState) => store.user);
  const app = useSelector((store: RootState) => store.appManager);

  const onboarding = useSelector((store: RootState) => store.onboardings);

  const [isConfirmOpen, setIsConfrimOpen] = useState(false);

  useEffect(() => {
    if (userState.status === 'loaded' && userState.user.email && !userState.user.isEmailConfirmed) {
      setIsConfrimOpen(true);
    }
  }, [userState]);

  useAuth();
  useFetchApps(!appId && !isNoRedirect);
  useSelectApp(appId);

  return (
    <div className={b({ noNav: !app.current })}>
      <Header
        className={`${b('header')}`}
        leftNav={app.current ? <ChooseAppContainer /> : undefined}
        withLogo={false}
      />

      {app.current && <AppSideNav appId={appId} className={`${b('side-nav')}`} />}

      <section className={b('content')}>
        {!app.current && app.status === 'loaded' ? <AddAppPage /> : children}
      </section>
      <ConfirmEmailModal isOpen={isConfirmOpen} onClose={() => setIsConfrimOpen(false)} />
    </div>
  );
};
