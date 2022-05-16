import React, { useEffect } from 'react';
import block from 'bem-cn';
import './DashboardLayout.scss';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Header } from '@components';
import { useAuth } from '@hooks';
import { AppSideNav } from '../AppSideNav/AppSideNav';
import { ChooseAppContainer } from '../../../../features/appsManagerSlice/containers/ChooseAppContainer/ChooseAppContainer';
import { RootState, useAppDispatch } from '../../../../store';
import { appsManagerSlice } from '../../../../features/appsManagerSlice/index';

const b = block('DashboardLayout');

interface Props {}

export const DashboardLayout: React.FunctionComponent<Props> = (props) => {
  const { children } = props;
  const { appId } = useParams<{ appId: string }>();
  const appsState = useSelector((store: RootState) => store.appManager);
  const dispatch = useAppDispatch();

  useAuth();

  useEffect(() => {
    if (!appsState.name && appsState.status === 'loaded') {
      dispatch(
        appsManagerSlice.actions.selectApp({
          id: appId,
          name: appsState.appsList.find((app) => app.id === appId)?.name,
          sdkToken: appsState.appsList.find((app) => app.id === appId)?.sdkToken,
          iosAppId: appsState.appsList.find((app) => app.id === appId)?.iosAppId as string,
          androidAppId: appsState.appsList.find((app) => app.id === appId)?.androidAppId as string,
          settings: appsState.appsList.find((app) => app.id === appId)?.settings,
          settingAndroid: appsState.appsList.find((app) => app.id === appId)?.settingAndroid,
          settingIos: appsState.appsList.find((app) => app.id === appId)?.settingIos,
          share: appsState.appsList.find((app) => app.id === appId)?.share,
          appLocalization: appsState.appsList.find((app) => app.id === appId)?.appLocalization
        })
      );
    }
  }, [appsState, dispatch, appId]);

  return (
    <div className={b()}>
      <Header className={`${b('header')}`} leftNav={<ChooseAppContainer />} withLogo={false} />
      <AppSideNav appId={appId} className={`${b('side-nav')}`} />
      <section className={b('content')}>{children}</section>
    </div>
  );
};
