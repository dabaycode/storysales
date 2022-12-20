import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import block from 'bem-cn';
import cn from 'classnames';
import { useTranslation } from 'react-i18next';
import './AppSideNav.scss';
import {
  Logo,
  IconDashboardAnalytics,
  IconDashboardStories,
  IconDashboardSettings,
  IconDashboardOnboarding
} from '@components';

const b = block('AppSideNav');

interface Props {
  appId: string;
  onlyLogo?: boolean;
  className?: string;
}

export const AppSideNav: React.FC<Props> = (props) => {
  const { appId, className, onlyLogo } = props;
  const location = useLocation();

  const tab = location.pathname.split('/')[3];

  const { t } = useTranslation();

  return (
    <nav className={cn(b(), className)}>
      <Link className={b('brand')} to="/">
        <Logo className={b('logo')} color="black" />
      </Link>

      {!onlyLogo && (
        <div className={b('linkContainer')}>
          <Link
            className={b('link', {
              current: tab === 'stories'
            })}
            to={`/dashboard/${appId}/stories`}
          >
            <IconDashboardStories className={b('icon').toString()} />
            {t('dashboard.sideMenu.stories')}
          </Link>
          <Link
            className={b('link', {
              current: tab === 'onboardings'
            })}
            to={`/dashboard/${appId}/onboardings`}
          >
            <IconDashboardOnboarding
              className={b('icon', {
                filled: true
              }).toString()}
            />
            {t('dashboard.sideMenu.onboarding')}
          </Link>
          <Link
            className={b('link', {
              current: tab === 'analytics'
            })}
            to={`/dashboard/${appId}/analytics`}
          >
            <IconDashboardAnalytics className={b('icon').toString()} />
            {t('dashboard.sideMenu.analytics')}
          </Link>
          <Link
            className={b('link', {
              current: tab === 'settings'
            })}
            to={`/dashboard/${appId}/settings`}
          >
            <IconDashboardSettings className={b('icon').toString()} />
            {t('dashboard.sideMenu.settings')}
          </Link>
        </div>
      )}
    </nav>
  );
};
