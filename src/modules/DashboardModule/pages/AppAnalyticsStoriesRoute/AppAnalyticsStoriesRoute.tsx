import React, { useEffect } from 'react';
import block from 'bem-cn';
import {
  AnalyticsHeader,
  AnalyticsInteractionsTab,
  AnalyticsLogicsTab
} from '@modules/DashboardModule/components';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { useParams } from 'react-router-dom';
import { fetchAnalyticsStoriesGroup } from '@features';
import { usePrevious } from '@hooks';
import './AppAnalyticsStoriesRoute.scss';

const b = block('AppAnalyticsStoriesRoute');

export const AppAnalyticsStoriesRoute: React.FC = () => {
  const { appId, groupId, tab } = useParams<{
    appId: string;
    groupId?: string;
    tab: 'stories' | 'logics';
  }>();

  const dispatch = useAppDispatch();
  const groupData = useSelector((store: RootState) => store.storiesAnalyticsGroup.data);
  const status = useSelector((store: RootState) => store.storiesAnalyticsGroup.status);
  const appStatus = useSelector((store: RootState) => store.appManager.status);
  const range = useSelector((store: RootState) => store.storiesAnalyticsGroup.range);
  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale);
  const prevRange = usePrevious(range);

  useEffect(() => {
    if (
      appId &&
      groupId &&
      groupId !== 'all' &&
      range.from &&
      range.to &&
      appStatus === 'loaded' &&
      status !== 'pending' &&
      JSON.stringify(prevRange) !== JSON.stringify(range)
    ) {
      dispatch(fetchAnalyticsStoriesGroup({ appId, groupId, range }));
    }
  }, [appId, groupId, range]);

  return (
    <div className={b()}>
      <AnalyticsHeader
        activeTab={groupData?.settings?.scoreResultLayersGroupId ? tab : undefined}
        appId={appId}
        groupId={groupId}
        isLoading={appStatus === 'pending' || status === 'pending'}
        title={currentLocale ? groupData?.title[currentLocale] : ''}
        withBack
      />
      {tab === 'stories' && <AnalyticsInteractionsTab />}
      {tab === 'logics' && <AnalyticsLogicsTab />}
    </div>
  );
};
