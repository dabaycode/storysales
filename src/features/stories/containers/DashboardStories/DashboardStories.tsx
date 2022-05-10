import React from 'react';
import block from 'bem-cn';
import { ErrorBoundary } from 'react-error-boundary';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import { DateTime } from 'luxon';
import Skeleton from 'react-loading-skeleton';
import { StoryStatus } from '@features/stories/types';
import { useTranslation } from 'react-i18next';
import { Icon } from '@components';
import AddStory from '../AddStory/AddStory';
import StoryPreview from '../../components/StoryPreview/StoryPreview';
import { useFetchStories } from '../../hooks';
import './DashboardStories.scss';
import { fetchRemoveStory, fetchUpdateStoryStatus } from '../../storiesSlice';
import { StoryRenderingFallback } from '../../components/StoryRenderingFallback/StoryRenderingFallback';

const b = block('DashboardStories');

type PropsType = {
  isLoading?: boolean;
};

export const DashboardStories: React.FunctionComponent<PropsType> = ({ isLoading }) => {
  useFetchStories();
  const dispatch = useAppDispatch();
  const app = useSelector((store: RootState) => store.appManager);
  const stories = useSelector((store: RootState) => store.stories.stories);
  const filter = useSelector((state: RootState) => state.stories.filter);
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();

  const { t } = useTranslation();

  const handleRemove = (storyId: string) => () => {
    const story = stories[storyId];

    dispatch(fetchRemoveStory({ appId, groupId, storyId, story }));
  };

  const handlePublish = (storyId: string) => () => {
    dispatch(fetchUpdateStoryStatus({ appId, groupId, storyId, status: StoryStatus.ACTIVE }));
  };

  const handleDePublish = (storyId: string) => () => {
    dispatch(fetchUpdateStoryStatus({ appId, groupId, storyId, status: StoryStatus.DRAFT }));
  };

  if (isLoading) {
    return (
      <div className={b()}>
        <div className={b('storyItem')}>
          <Skeleton height={416} style={{ borderRadius: 12 }} width={234} />
        </div>

        <div className={b('storyItem')}>
          <Skeleton height={416} style={{ borderRadius: 12 }} width={234} />
        </div>

        <div className={b('storyItem')}>
          <Skeleton height={416} style={{ borderRadius: 12 }} width={234} />
        </div>

        <div className={b('storyItem')}>
          <Skeleton height={416} style={{ borderRadius: 12 }} width={234} />
        </div>
      </div>
    );
  }

  return (
    <div className={b()}>
      <div className={b('storyItem')}>
        <div className={b('story', { add: true })}>
          <AddStory />
        </div>
      </div>

      {!!app.currentLocale &&
        Object.values(stories)
          // @ts-ignore
          .filter((story) => story.storyData[app.currentLocale].status === filter)
          .sort((storyA, storyB) => (storyA.position < storyB.position ? -1 : 1))
          .map((story) => (
            <div className={b('storyItem')} key={story.id}>
              <div className={b('story')}>
                <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
                  <StoryPreview dashboardVariant story={story} />
                </ErrorBoundary>
                <div className={b('overlay')}>
                  <div className={b('mainButtons')}>
                    {(filter === StoryStatus.DRAFT || filter === StoryStatus.INACTIVE) && (
                      <button className={b('btn')} onClick={handlePublish(story.id)}>
                        <Icon className={b('btn-icon').toString()} name="publish" />
                        {t('dashboard.stories.publish')}
                      </button>
                    )}

                    {(filter === StoryStatus.ACTIVE || filter === StoryStatus.INACTIVE) && (
                      <button className={b('btn')} onClick={handleDePublish(story.id)}>
                        <Icon className={b('btn-icon').toString()} name="archive" />
                        {t('dashboard.stories.removeToDraft')}
                      </button>
                    )}

                    <Link
                      className={b('btn')}
                      to={{
                        pathname: `/editor/${appId}/${groupId}`,
                        state: { story: story.id }
                      }}
                    >
                      <Icon className={b('btn-icon').toString()} name="edit-fresh" />
                      {t('dashboard.stories.openInEditor')}
                    </Link>
                  </div>

                  <div className={b('toolBar')}>
                    <button className={b('removeBtn')} onClick={handleRemove(story.id)}>
                      <Icon
                        className={b('removeBtnIcon', { single: true }).toString()}
                        name="delete-fresh"
                      />
                    </button>
                  </div>
                </div>
              </div>

              <div className={b('storyParams')}>
                <div className={b('storyParamsItem')}>
                  {DateTime.fromISO(story.createdAt)
                    .toLocaleString({
                      day: 'numeric',
                      month: 'numeric',
                      year: '2-digit'
                    })
                    .replaceAll('/', '.')}
                </div>
              </div>
            </div>
          ))}
    </div>
  );
};
