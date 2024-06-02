import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import block from 'bem-cn';
import cn from 'classnames';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState } from '@store';
import Skeleton from 'react-loading-skeleton';
import { AppCollaborationFeatures, useGetAccessByCollaboratorRole } from '@features';
import { UserRole } from '@features/user/types';
import {
  Logo,
  IconDashboardAnalytics,
  IconDashboardStories,
  IconDashboardSettings,
  IconDashboardOnboarding,
  IconDashboardTemplates,
  IconDashboardCard
} from '@components';
import './AppSideNav.scss';

const b = block('AppSideNav');

interface AppSideNavProps {
  isLoading?: boolean;
  onlyLogo?: boolean;
  className?: string;
}

export const AppSideNav: React.FC<AppSideNavProps> = (props) => {
  const { className, isLoading, onlyLogo } = props;
  const location = useLocation();
  const currentAppId = useSelector((store: RootState) => store.appManager.current?.id);
  const userRole = useSelector((store: RootState) => store.user.user.role);

  const module = location.pathname.split('/')[2];
  const tab = location.pathname.split('/')[3];

  const { t } = useTranslation();

  const isAppSettingsAvailable = useGetAccessByCollaboratorRole({
    feature: AppCollaborationFeatures.CHANGE_APP_SETTINGS
  });

  const isAppBillingAvailable = useGetAccessByCollaboratorRole({
    feature: AppCollaborationFeatures.BILLING_APP
  });

  return (
    <nav className={cn(b(), className)}>
      <Link className={b('brand')} to="/">
        <Logo className={b('logo')} color="black" />
      </Link>

      {!onlyLogo && (
        <div>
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
              {isAppBillingAvailable && userRole !== UserRole.ADMIN && (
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
        </div>
      )}
    </nav>
  );
};
