import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import block from 'bem-cn';
import './AppHeaderNav.scss';
import { Icon } from '@components';

const b = block('AppHeaderNav');

interface Props {
  appId: number;
}

export const AppHeaderNav: React.FunctionComponent<Props> = (props) => {
  const { appId } = props;
  const location = useLocation();

  return (
    <nav className={b()}>
      <Link
        className={b('link', { current: location.pathname === `/dashboard/${appId}/stories` })}
        to={`/dashboard/${appId}/stories`}
      >
        <Icon className={b('icon').toString()} name="story" />
        Stories
      </Link>
      <Link
        className={b('link', { current: location.pathname === `/dashboard/${appId}/analytics` })}
        to={`/dashboard/${appId}/analytics`}
      >
        <Icon className={b('icon').toString()} name="analytics" />
        Analytics
      </Link>
      <Link
        className={b('link', { current: location.pathname === `/dashboard/${appId}/settings` })}
        to={`/dashboard/${appId}/settings`}
      >
        <Icon className={b('icon').toString()} name="settings" />
        Settings
      </Link>
    </nav>
  );
};
