import React, { useMemo, useCallback, useState, useEffect } from 'react';
import block from 'bem-cn';
import { useParams, useHistory } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import { storiesAnalyticsGroupSlice } from '@features';
import { useSelector } from 'react-redux';
import Skeleton from 'react-loading-skeleton';
import { DateTime } from 'luxon';
import { useTranslation } from 'react-i18next';
import { HeaderBackButton, Tabs, TabType } from '@components';
import { FreshDatepicker } from '@components/_fresh';
import './AppAnalyticsRoute.scss';
import { StoryGroupsTab } from './_components/StoryGroupsTab/StoryGroupsTab';
import { InteractionsTab } from './_components/InteractionsTab/InteractionsTab';

const b = block('AppAnalyticsRoute');

type RangeType = {
  from: any;
  to: any;
};

export const AppAnalyticsRoute: React.FC = () => {
  const { appId, groupId } = useParams<{ appId: string; groupId?: string }>();

  const history = useHistory();
  const dispatch = useAppDispatch();

  const groups = useSelector((store: RootState) => store.groupsAnalytic.data);
  const app = useSelector((store: RootState) => store.appManager);

  const { t } = useTranslation();

  const [isFromChoosen, setIsFromChoosen] = useState<boolean>(false);

  const [range, setRange] = useState<RangeType>({
    from: DateTime.now().startOf('month').toSeconds(),
    to: DateTime.now().endOf('month').toSeconds()
  });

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
        title: t('dashboard.analitycs.storyGroup'),
        component: StoryGroupsTab,
        onClick: handleStoryGroupsAnalitycsTabClick
      },
      {
        id: 'InteractionsAnalitycsTab',
        title: t('dashboard.analitycs.interactions'),
        component: InteractionsTab,
        onClick: handleInteractionsAnalitycsTabClick
      }
    ],
    [handleInteractionsAnalitycsTabClick, handleStoryGroupsAnalitycsTabClick]
  );

  useEffect(() => {
    dispatch(storiesAnalyticsGroupSlice.actions.setRange(range));
  }, [dispatch, range]);

  const handleChangeDate = (date: any) => {
    const newDate = date.value;

    if (isFromChoosen) {
      if (newDate >= range.from) {
        setRange((prevState) => ({
          ...prevState,
          to: DateTime.fromSeconds(newDate).endOf('day').toSeconds()
        }));
        setIsFromChoosen(false);
      } else {
        setRange((prevState) => ({ ...prevState, from: newDate }));
      }
    } else {
      setRange({ from: newDate, to: newDate });
      setIsFromChoosen(true);
    }
  };

  return (
    <div className={b()}>
      <div className={b('tabs')}>
        <Tabs
          initialTabId={groupId ? 'InteractionsAnalitycsTab' : 'StoryGroupsAnalitycsTab'}
          tabHeaderControl={
            <div className={b('header')}>
              {app.status === 'pending' ? (
                <>
                  <Skeleton
                    height={40}
                    style={{
                      borderRadius: 12
                    }}
                    width={138}
                  />
                  <Skeleton
                    height={40}
                    style={{
                      borderRadius: 12
                    }}
                    width={240}
                  />
                </>
              ) : (
                <>
                  <div className={b('headerContainer')}>
                    <HeaderBackButton />
                    <h1 className={b('headerTitle')}>{app.title}</h1>
                  </div>
                  <FreshDatepicker
                    dropdownPosition="left"
                    id="TimerWidgetSettings"
                    label=""
                    theme="light"
                    type="range"
                    value={range}
                    onChange={handleChangeDate}
                  />
                </>
              )}
            </div>
          }
          tabs={tabsItems}
        />
      </div>
    </div>
  );
};
