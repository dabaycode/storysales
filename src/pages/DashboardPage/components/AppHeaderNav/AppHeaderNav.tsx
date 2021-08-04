import React from 'react';
import { Link } from 'react-router-dom';
import block from 'bem-cn';
import './AppHeaderNav.scss';
import { Icon } from '@components';

const b = block('AppHeaderNav');

interface Props {
  appId: number;
}

export const AppHeaderNav: React.FunctionComponent<Props> = (props) => {
  const { appId } = props;

  return (
    <nav className={b()}>
      <Link className={b('link')} to={`/dashboard/${appId}/stories`}>
        <Icon className={b('icon')} name="story" />
        Stories
      </Link>
      <Link className={b('link')} to={`/dashboard/${appId}/analytics`}>
        <Icon className={b('icon')} name="analytics" />
        Analytics
      </Link>
      <Link className={b('link')} to={`/dashboard/${appId}/settings`}>
        <Icon className={b('icon')} name="settings" />
        Settings
      </Link>
    </nav>
  );
};
