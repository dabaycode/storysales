import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import block from 'bem-cn';
import cn from 'classnames';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState } from '@store';
import Skeleton from 'react-loading-skeleton';
import './AppSideNav.scss';
import { AppCollaborationFeatures, useGetAccessByCollaboratorRole } from '@features';
import { useGetCurrentApp } from '@features/stories/hooks';
import {
  Logo,
  IconDashboardAnalytics,
  IconDashboardStories,
  IconDashboardSettings,
  IconDashboardOnboarding,
  IconDashboardTemplates,
  IconDashboardCard
} from '@components';

const b = block('AppSideNav');

interface AppSideNavProps {
  isLoading?: boolean;
  onlyLogo?: boolean;
  className?: string;
}

export const AppSideNav: React.FC<AppSideNavProps> = (props) => {
  const { className, isLoading, onlyLogo } = props;
  const location = useLocation();
  const currentAppId = useSelector((store: RootState) => store.appManager.current);

  const module = location.pathname.split('/')[2];
  const tab = location.pathname.split('/')[3];

  const { t } = useTranslation();

  const currentApp = useGetCurrentApp();

  const isAppSettingsAvailable = useGetAccessByCollaboratorRole({
    feature: AppCollaborationFeatures.CHANGE_APP_SETTINGS,
    app: currentApp
  });

  const isAppBillingAvailable = useGetAccessByCollaboratorRole({
    feature: AppCollaborationFeatures.BILLING_APP,
    app: currentApp
  });

  return (
    <nav className={cn(b(), className)}>
      <Link className={b('brand')} to="/">
        <Logo className={b('logo')} color="black" />
      </Link>

      {!onlyLogo && (
        <>
          {isLoading ? (
            <div className={b('loadContainer')}>
              <Skeleton
                height={56}
                style={{
                  borderRadius: 16
                }}
                width="100%"
              />
              <Skeleton
                height={56}
                style={{
                  borderRadius: 16
                }}
                width="100%"
              />
              <Skeleton
                height={56}
                style={{
                  borderRadius: 16
                }}
                width="100%"
              />
              <Skeleton
                height={56}
                style={{
                  borderRadius: 16
                }}
                width="100%"
              />
              <Skeleton
                height={56}
                style={{
                  borderRadius: 16
                }}
                width="100%"
              />
            </div>
          ) : (
            <div className={b('linkContainer')}>
              <Link
                className={b('link', {
                  current: module !== 'templates' && tab === 'stories'
                })}
                to={`/dashboard/${currentAppId}/stories`}
              >
                <IconDashboardStories className={b('icon').toString()} />
                {t('dashboard.sideMenu.stories')}
              </Link>
              <Link
                className={b('link', {
                  current: module !== 'templates' && tab === 'onboarding'
                })}
                to={`/dashboard/${currentAppId}/onboarding`}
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
                  current: module === 'templates'
                })}
                to="/dashboard/templates/stories"
              >
                <IconDashboardTemplates
                  className={b('icon', {
                    filled: true
                  }).toString()}
                />
                {t('dashboard.sideMenu.templates')}
              </Link>
              <Link
                className={b('link', {
                  current: tab === 'analytics'
                })}
                to={`/dashboard/${currentAppId}/analytics`}
              >
                <IconDashboardAnalytics className={b('icon').toString()} />
                {t('dashboard.sideMenu.analytics')}
              </Link>
              {isAppSettingsAvailable && (
                <Link
                  className={b('link', {
                    current: tab === 'settings'
                  })}
                  to={`/dashboard/${currentAppId}/settings`}
                >
                  <IconDashboardSettings className={b('icon').toString()} />
                  {t('dashboard.sideMenu.settings')}
                </Link>
              )}
              {isAppBillingAvailable && (
                <Link
                  className={b('link', {
                    current: tab === 'billing'
                  })}
                  to={`/dashboard/${currentAppId}/billing`}
                >
                  <IconDashboardCard className={b('icon', { filled: true }).toString()} />
                  {t('dashboard.sideMenu.billing')}
                </Link>
              )}
            </div>
          )}
        </>
      )}
    </nav>
  );
};
