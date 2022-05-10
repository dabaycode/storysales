import React from 'react';
import block from 'bem-cn';
import './StoriesTab.scss';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { DashboardStories, StoriesFilter, fetchStoriesGroup, storiesGroupSlice } from '@features';
import { RootState, useAppDispatch } from '@store';
import Skeleton from 'react-loading-skeleton';
import { useTranslation } from 'react-i18next';
import { IconEditFresh } from '@components';

const b = block('StoriesTab');

export const StoriesTab: React.FunctionComponent = () => {
  const dispatch = useAppDispatch();
  const [isNoGroup, setNoGroup] = React.useState<boolean>(false);
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();
  const app = useSelector((store: RootState) => store.appManager);

  const storiesGroupState = useSelector((state: RootState) => state.storiesGroup);

  const { t } = useTranslation();

  React.useEffect(() => {
    if (groupId) {
      dispatch(fetchStoriesGroup({ appId, groupId }));
      setNoGroup(false);
    } else {
      dispatch(storiesGroupSlice.actions.init(null));
      setNoGroup(true);
    }
  }, [appId, groupId, dispatch, app.currentLocale]);

  if (storiesGroupState.status === 'pending') {
    return (
      <div className={b()}>
        <div className={b('header')}>
          <div className={b('headerContainer')}>
            <Skeleton height={40} style={{ marginRight: 20, borderRadius: 12 }} width={138} />

            <Skeleton height={36} style={{ borderRadius: 12 }} width={84} />
          </div>
        </div>
        <div className={b('carousel')}>
          <DashboardStories isLoading />
        </div>
      </div>
    );
  }

  if (isNoGroup) {
    return (
      <div className={b()}>
        <div className={b('carousel')}>
          <div className={b('emptyStory')}>
            <p className={b('emptyStoryTitle')}>{t('dashboard.stories.noGroupText')}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!storiesGroupState.data) {
    return (
      <div className={b()}>
        <div className={b('carousel')}>
          <div className={b('emptyStory')}>
            <p className={b('emptyStoryTitle')}>{t('dashboard.stories.emptyText')}</p>
          </div>
        </div>
      </div>
    );
  }

  const storiesGroup = storiesGroupState.data;

  return (
    <div className={b()}>
      <div className={b('header')}>
        <div className={b('headerContainer')}>
          <p className={b('headerTitle')}>{storiesGroup.title}</p>

          {/* <span className={b('headerCount')}>{storiesGroup.stories.length} stories</span> */}
        </div>
        <div className={b('filters')}>
          <StoriesFilter className={b('filtersStories')} />
          <Link className={b('btn')} to={`/editor/${appId}/${groupId}`}>
            <IconEditFresh className={b('btnIcon')} />
            <span>{t('dashboard.stories.openEditor')}</span>
          </Link>
        </div>
        {/* <div className={b('lang')} /> */}
      </div>
      <div className={b('carousel')}>
        <DashboardStories />
      </div>
    </div>
  );
};
