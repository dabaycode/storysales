import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import './DashboardLayout.scss';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ConfirmEmailModal } from '@modules/AuthModule/_components';
import { useTranslation } from 'react-i18next';
import { AddAppPage } from '@modules';
import { useFetchApps, useSelectApp } from '@features';
import { Header } from '@components';
import { useAuth } from '@hooks';
import { AppSideNav } from '../AppSideNav/AppSideNav';
import { ChooseAppContainer } from '../../../../features/appsManagerSlice/containers/ChooseAppContainer/ChooseAppContainer';
import { RootState } from '../../../../store';

const b = block('DashboardLayout');

interface Props {}

export const DashboardLayout: React.FunctionComponent<Props> = (props) => {
  const { children } = props;
  const { appId } = useParams<{ appId: string }>();
  const userState = useSelector((store: RootState) => store.user);
  const app = useSelector((store: RootState) => store.appManager);

  const [isConfirmOpen, setIsConfrimOpen] = useState(false);

  const { t } = useTranslation();

  useEffect(() => {
    if (userState.status === 'loaded' && userState.user.email && !userState.user.isEmailConfirmed) {
      setIsConfrimOpen(true);
    }
  }, [userState]);

  useAuth();
  useFetchApps(!appId);
  useSelectApp(appId);

  return (
    <div className={b({ noNav: !app.current })}>
      <Header
        className={`${b('header')}`}
        leftNav={
          app.current ? (
            <ChooseAppContainer />
          ) : (
            <div className={b('addAppText')}>{t('dashboard.header.addNewApp')}</div>
          )
        }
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
