import React from 'react';
import { Link, useHistory } from 'react-router-dom';
import block from 'bem-cn';
import cn from 'classnames';
import { LocaleSelector } from '@features';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import {
  Logo,
  IconSelectArrowFresh,
  IconProfile,
  IconDashboardSettings,
  IconLogout
} from '@components';
import { Auth, logout } from '@utils';
import { Drop } from '@custom';
import './Header.scss';

type Props = {
  leftNav?: React.ReactElement;
  centerNav?: React.ReactElement;
  className?: string;
  withLogo?: boolean;
};

const b = block('Header');

export const Header: React.FunctionComponent<Props> = (props) => {
  const { leftNav, centerNav, className, withLogo = true } = props;

  const dispatch = useDispatch();
  const history = useHistory();

  const handleLogout = () => {
    logout(dispatch);
    history.push('/');
  };

  const { t } = useTranslation();

  return (
    <header className={b()}>
      <div className={cn(`${b('container', { noLogo: !withLogo })}`, className)}>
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
          <LocaleSelector theme="light" />

          <div className={b('separator')} />

          <Drop
            control={
              <div className={b('authControl')}>
                <IconProfile className={b('authControlIcon').toString()} />

                <span className={b('authControlText')}>
                  {Auth.user ? Auth.user.fullName : 'unknown'}
                </span>

                <IconSelectArrowFresh className={b('authControlArrow').toString()} />
              </div>
            }
            isRight
          >
            <div className={cn('SelectDropdown', `${b('authControlDropdown')}`)}>
              <Link className={b('authControlDropdownItem')} to="/account/settings">
                <IconDashboardSettings className={b('authControlDropdownItemIcon').toString()} />
                {t('nav.settings')}
              </Link>
              <div
                className={b('authControlDropdownItem')}
                role="button"
                tabIndex={-1}
                onClick={handleLogout}
                onKeyDown={handleLogout}
              >
                <IconLogout className={b('authControlDropdownItemIcon').toString()} />
                {t('nav.logout')}
              </div>
            </div>
          </Drop>
        </div>
      </div>
    </header>
  );
};
