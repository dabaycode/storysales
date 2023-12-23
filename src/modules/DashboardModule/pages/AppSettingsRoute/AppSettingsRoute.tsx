import React, { useEffect, useState } from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetAccessByCollaboratorRole, AppCollaborationFeatures } from '@features';
import { useGetCurrentApp } from '@features/stories/hooks';
import { Tabs, TabType } from '@components';
import { AppSettingsTab } from './components/AppSettingsTab/AppSettingsTab';
import { LocalizationTab } from './components/LocalizationTab/LocalizationTab';
import { StyleTab } from './components/StyleTab/StyleTab';
import { TeamTab } from './components/TeamTab';
import './AppSettingsRoute.scss';

const b = block('AppSettingsRoute');

export const AppSettingsRoute: React.FunctionComponent = () => {
  const { tab } = useParams<{ tab?: string }>();

  const { t } = useTranslation();

  const tabsItems: TabType[] = [
    {
      id: 'AppSettingsTab',
      title: t('dashboard.apps.nav.settings'),
      component: AppSettingsTab
    },
    {
      id: 'Team',
      title: t('dashboard.apps.nav.team'),
      component: TeamTab
    },
    {
      id: 'Style',
      title: t('dashboard.apps.nav.style'),
      component: StyleTab
    },
    {
      id: 'Localization',
      title: t('dashboard.apps.nav.localization'),
      component: LocalizationTab
    }
    // {
    //   id: 'TestDeviceTab',
    //   title: 'Test device',
    //   component: TestDeviceTab
    // },
  ];

  const currentApp = useGetCurrentApp();

  const isTeamAvailable = useGetAccessByCollaboratorRole({
    app: currentApp,
    feature: AppCollaborationFeatures.INVITE_COLLABORATORS
  });

  const [tabs, setTabs] = useState(tabsItems);

  useEffect(() => {
    if (!isTeamAvailable) {
      setTabs(tabsItems.filter((item) => item.id !== 'Team'));
    } else {
      setTabs(tabsItems);
    }
  }, [isTeamAvailable]);

  return (
    <div className={b()}>
      <div className={b('tabs')}>
        <Tabs initialTabId={tab || 'AppSettingsTab'} tabs={tabs} />
      </div>
    </div>
  );
};
