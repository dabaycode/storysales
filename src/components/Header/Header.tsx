import React from 'react';
import { Link, useHistory } from 'react-router-dom';
import block from 'bem-cn';
import cn from 'classnames';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import {
  Logo,
  IconSelectArrowFresh,
  IconProfile,
  IconDashboardSettings,
  IconLogout,
  TrialTimer,
  HeaderAction,
  IconBilling
} from '@components';
import { Auth, logout } from '@utils';
import { Drop } from '@custom';
import './Header.scss';
import { useGetUserSubscription } from '@hooks';

type HeaderProps = {
  leftNav?: React.ReactElement;
  centerNav?: React.ReactElement;
  className?: string;
  withLogo?: boolean;
};

const b = block('Header');

export const Header: React.FC<HeaderProps> = (props) => {
  const { leftNav, centerNav, className, withLogo = true } = props;

  const dispatch = useAppDispatch();
  const history = useHistory();

  const handleLogout = () => {
    logout(dispatch);
    history.push('/');
  };

  const { t } = useTranslation();

  const user = useSelector((state: RootState) => state.user.user);
  const userSubcription = useGetUserSubscription();

  return (
    <header className={b()}>
      <div className={cn(`${b('container', { noLogo: !withLogo })}`, className)}>
        <div className={b('col')}>
          {withLogo && (
            <Link className={b('brand')} to="/">
              <Logo color="black" />
            </Link>
          )}
          <div className={b('nav')}>{leftNav}</div>
        </div>
        <div className={b('col', { centered: true })}>{centerNav}</div>
        <div className={b('col', { right: true })}>
          {userSubcription.isUnpaid ? (
            <>
              <HeaderAction
                actionLink={`${process.env.REACT_APP_STRIPE_BILLING_LINK}?prefilled_email=${user.email}`}
                actionText={t('user.managePayments')}
                isExternal
                text={t('user.billingIssue')}
              />
              <div className={b('separator')} />
            </>
          ) : (
            <>
              {userSubcription.isTrialing && (
                <>
                  <TrialTimer trialLeftTime={userSubcription.trialLeft} userLocale={user.locale} />
                  <div className={b('separator')} />
                </>
              )}
            </>
          )}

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
                <IconProfile className={b('authControlDropdownItemIcon').toString()} />
                {t('nav.account')}
              </Link>
              <div
                className={b('authControlDropdownItem')}
                onClick={() => {
                  window.open(
                    `${process.env.REACT_APP_STRIPE_BILLING_LINK}?prefilled_email=${user.email}`,
                    '_blank'
                  );
                }}
              >
                <IconBilling
                  className={b('authControlDropdownItemIcon', { fill: true }).toString()}
                />
                {t('nav.billing')}
              </div>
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
