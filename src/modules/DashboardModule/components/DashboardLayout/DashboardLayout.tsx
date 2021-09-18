import React from 'react';
import block from 'bem-cn';
import './DashboardLayout.scss';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Header } from '@components';
import { AppHeaderNav } from '../AppHeaderNav/AppHeaderNav';
import { AppSideNav } from '../AppSideNav/AppSideNav';
import { ChooseAppContainer } from '../../../../features/appsManagerSlice/containers/ChooseAppContainer/ChooseAppContainer';
import { RootState } from '../../../../store';

const b = block('DashboardLayout');

interface Props {}

export const DashboardLayout: React.FunctionComponent<Props> = (props) => {
  const { children } = props;
  const { appId } = useParams<{ appId: string }>();
  const appsState = useSelector((store: RootState) => store.appManager);

  return (
    <div className={b()}>
      <Header className={`${b('header')}`} leftNav={<ChooseAppContainer />} withLogo={false} />
      <AppSideNav appId={appId} className={`${b('side-nav')}`} />
      <section className={b('content')}>{children}</section>
    </div>
  );
};
