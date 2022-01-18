import React, { useMemo, useCallback, useState, useEffect } from 'react';
import block from 'bem-cn';
import { Link, useParams, useHistory } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import { fetchGroupsList, storiesAnalyticsGroupSlice } from '@features';
import { useSelector } from 'react-redux';
import Skeleton from 'react-loading-skeleton';
import { Header, Tabs, TabType, Datepicker } from '@components';
import { FreshDatepicker } from '@components/fresh';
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
  const app = useSelector((store: RootState) => store.appManager);

  type RangeType = {
    from: Date;
    to: Date;
  };

  const [isFromChoosen, setIsFromChoosen] = useState<boolean>(false);

  const [range, setRange] = useState<RangeType>({
    from: new Date(),
    to: new Date()
  });

  useEffect(() => {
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

  useEffect(() => {
    const date = new Date();
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);

    setRange({
      from: firstDay,
      to: lastDay
    });
  }, []);

  useEffect(() => {
    dispatch(storiesAnalyticsGroupSlice.actions.setRange(range));
  }, [dispatch, range]);

  const handleChangeDate = (date: any) => {
    const newDate = new Date(date.value);

    if (isFromChoosen) {
      if (newDate >= range.from) {
        setRange((prevState) => ({ ...prevState, to: newDate }));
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
                  <h1 className={b('headetTitle')}>{app.name}</h1>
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
