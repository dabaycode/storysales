import React from 'react';
import block from 'bem-cn';
import { ErrorBoundary } from 'react-error-boundary';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import { DateTime } from 'luxon';
import Skeleton from 'react-loading-skeleton';
import { Story, StoryStatus } from '@features/stories/types';
import { useTranslation } from 'react-i18next';
import { useIsDefaultLanguageChoosen } from '@features/stories/hooks';
import { useGroupPublish } from '@features/groups/hooks';
import { StoryCardMessage } from '@features/stories/components';
import { Icon } from '@components';
import AddStory from '../AddStory/AddStory';
import StoryPreview from '../../components/StoryPreview/StoryPreview';
import './DashboardStories.scss';
import { fetchCreateStory, fetchRemoveStory, fetchUpdateStoryStatus } from '../../storiesSlice';
import { StoryRenderingFallback } from '../../components/StoryRenderingFallback/StoryRenderingFallback';

const b = block('DashboardStories');

type PropsType = {
  isLoading?: boolean;
};

const MOCK_STYLE = {
  width: 234,
  height: 416,
  borderRadius: 12
};

export const DashboardStories: React.FunctionComponent<PropsType> = ({ isLoading }) => {
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();

  useGroupPublish(appId, groupId);

  const dispatch = useAppDispatch();
  const app = useSelector((store: RootState) => store.appManager);
  const stories = useSelector((store: RootState) => store.stories.stories);
  const filter = useSelector((state: RootState) => state.stories.filter);
  const onDefaultLocale = useIsDefaultLanguageChoosen();
  const storiesArray = Object.values(stories);

  const positionsValues = storiesArray.map((story: Story, index) => ({
    value: index + 1,
    title: `#${index + 1}`
  }));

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

  const handleCopyStory = (storyId: string) => () => {
    dispatch(
      fetchCreateStory({
        appId,
        groupId,
        story: {
          ...stories[storyId],
          position: positionsValues[positionsValues.length - 1].value + 1
        }
      })
    );
  };

  if (isLoading) {
    return (
      <div className={b()}>
        {Array.from(Array(4)).map(() => (
          <div className={b('storyItem')}>
            <Skeleton
              height={MOCK_STYLE.height}
              style={{ borderRadius: MOCK_STYLE.borderRadius }}
              width={MOCK_STYLE.width}
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={b()}>
      <div className={b('storyItem')}>
        <div className={b('story', { add: onDefaultLocale })}>
          {onDefaultLocale ? (
            <AddStory />
          ) : (
            <StoryCardMessage text={t('editor.noCreateStories')} theme="light" />
          )}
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

                    {onDefaultLocale && (
                      <button className={b('btn')} onClick={handleCopyStory(story.id)}>
                        <Icon className={b('btn-icon').toString()} name="copy" />
                        {t('editor.duplicate')}
                      </button>
                    )}
                  </div>

                  {onDefaultLocale && (
                    <div className={b('toolBar')}>
                      <button className={b('removeBtn')} onClick={handleRemove(story.id)}>
                        <Icon
                          className={b('removeBtnIcon', { single: true }).toString()}
                          name="delete-fresh"
                        />
                      </button>
                    </div>
                  )}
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
