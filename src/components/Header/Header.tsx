import React from 'react';
import { Link, useHistory } from 'react-router-dom';
import block from 'bem-cn';
import cn from 'classnames';
import { Icon, Logo } from '@components';
import { Auth } from '@utils';
import './Header.scss';
import { Drop } from '@custom';

type Props = {
  leftNav?: React.ReactElement;
  centerNav?: React.ReactElement;
  className?: string;
  withLogo?: boolean;
};

const b = block('Header');

export const Header: React.FunctionComponent<Props> = (props) => {
  const { leftNav, centerNav, className, withLogo = true } = props;
  const history = useHistory();

  const handleLogout = () => {
    localStorage.removeItem('auth');
    history.push('/');
  };

  return (
    <header className={cn(`${b({ noLogo: !withLogo })}`, className)}>
      <div className={b('col')}>
        {withLogo && (
          <Link className={b('brand')} to="/">
            <Logo />
          </Link>
        )}
        <div className={b('nav')}>{leftNav}</div>
      </div>
      <div className={b('col', { centered: true })}>{centerNav}</div>
      <div className={b('col', { right: true })}>
        <Drop
          control={
            <div className={b('authControl')}>
              {Auth.user ? Auth.user.fullName : 'unknown'}
              <Icon className={`${b('authControlIcon')}`} name="select-arrow" />
            </div>
          }
          isRight
        >
          <div className={cn('SelectDropdown', `${b('authControlDropdown')}`)}>
            <Link className={b('authControlDropdownItem')} to="/account/settings">
              Account Settings
            </Link>
            <div
              className={b('authControlDropdownItem')}
              role="button"
              tabIndex={-1}
              onClick={handleLogout}
              onKeyDown={handleLogout}
            >
              Logout
            </div>
          </div>
        </Drop>
      </div>
    </header>
  );
};
