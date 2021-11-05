import React, { useMemo, useCallback } from 'react';
import block from 'bem-cn';
import { Link, useParams, useHistory } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import { fetchGroupsList } from '@features';
import { useSelector } from 'react-redux';
import { Header, Tabs, TabType, Datepicker } from '@components';
import './AppAnalyticsRoute.scss';
import { StoryGroupsTab } from './_components/StoryGroupsTab/StoryGroupsTab';
import { InteractionsTab } from './_components/InteractionsTab/InteractionsTab';

const b = block('AppAnalyticsRoute');

interface Props {}

export const AppAnalyticsRoute: React.FunctionComponent<Props> = (props) => {
  const { appId, groupId } = useParams<{ appId: string; groupId?: string }>();

  const history = useHistory();
  const dispatch = useAppDispatch();

  const groups = useSelector((store: RootState) => store.groupsList.groups);

  React.useEffect(() => {
    if (!groups.length) {
      dispatch(fetchGroupsList({ appId }));
    }
  }, [appId, dispatch, groups.length]);

  const handleStoryGroupsAnalitycsTabClick = useCallback(() => {
    history.push(`/dashboard/${appId}/analytics`);
  }, [appId, history]);

  const handleInteractionsAnalitycsTabClick = useCallback(() => {
    if (!groupId && groups.length) {
      history.push(`/dashboard/${appId}/analytics/${groups[0].id}`);
    }
  }, [appId, groupId, groups, history]);

  const tabsItems: TabType[] = useMemo(
    () => [
      {
        id: 'StoryGroupsAnalitycsTab',
        title: 'Story groups',
        component: StoryGroupsTab,
        onClick: handleStoryGroupsAnalitycsTabClick
      },
      {
        id: 'InteractionsAnalitycsTab',
        title: 'Interactions',
        component: InteractionsTab,
        onClick: handleInteractionsAnalitycsTabClick
      }
    ],
    [handleInteractionsAnalitycsTabClick, handleStoryGroupsAnalitycsTabClick]
  );

  const handleChangeDate = () => {};

  return (
    <div className={b()}>
      <div className={b('header')}>
        <div className={b('headerContent')}>
          <p className={b('headerContentTitle')}>Analytics</p>

          <div className={b('headerDateRange')}>
            <Datepicker
              id="TimerWidgetSettings"
              label=""
              theme="dark"
              value={new Date()}
              withTime
              onChange={handleChangeDate}
            />
          </div>
        </div>
      </div>
      <div className={b('tabs')}>
        <Tabs
          initialTabId={groupId ? 'InteractionsAnalitycsTab' : 'StoryGroupsAnalitycsTab'}
          tabs={tabsItems}
        />
      </div>
    </div>
  );
};
