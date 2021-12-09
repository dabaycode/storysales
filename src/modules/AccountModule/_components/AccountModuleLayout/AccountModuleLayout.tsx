import './AccountModuleLayout.scss';

import React from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AppSideNav } from '@modules/DashboardModule/components/AppSideNav/AppSideNav';
import { Header, NavButton } from '@components';
import { RootState } from '../../../../store';

const b = block('AccountModuleLayout');

interface Props {}

export const AccountModuleLayout: React.FunctionComponent<Props> = (props) => {
  const { children } = props;
  const app = useSelector((store: RootState) => store.appManager);

  return (
    <div className={b()}>
      <Header
        className={`${b('header')}`}
        leftNav={<NavButton link="/dashboard" text="Back to projects" />}
        withLogo={false}
      />

      <AppSideNav appId={app.current as string} className={`${b('side-nav')}`} />
      <section className={b('content')}>{children}</section>
    </div>
  );
};
