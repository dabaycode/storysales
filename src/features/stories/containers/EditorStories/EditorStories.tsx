import React, { useEffect, useCallback, useState } from 'react';
import block from 'bem-cn';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import { ErrorBoundary } from 'react-error-boundary';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { useParams } from 'react-router-dom';
import SimpleBar from 'simplebar-react';
import { useTranslation } from 'react-i18next';
import { StoryCardMessage, StoryHiddenMessage } from '@features/stories/components';
import { useFetchStories, useIsDefaultLanguageChoosen } from '@features/stories/hooks';
import { useCardSize } from '@hooks';
import { StoryRenderingFallback } from '../../components/StoryRenderingFallback/StoryRenderingFallback';
import { storiesSlice } from '../../storiesSlice';
import AddStory from '../AddStory/AddStory';
import StoryEditor from '../StoryEditor/StoryEditor';
import StoryPreview from '../../components/StoryPreview/StoryPreview';
import './EditorStories.scss';

const b = block('EditorStories');

const CMD_KEY_CODE = 91;
const CONTROL_KEY_CODE = 17;

export const EditorStories: React.FC = () => {
  const dispatch = useAppDispatch();
  const { appId, groupId } = useParams<{ groupId: string; appId: string }>();

  const { t } = useTranslation();

  const state = useSelector((store: RootState) => store.stories);
  const stories = useSelector((store: RootState) => store.stories.stories);
  const selectedWidget = useSelector((store: RootState) => store.stories.editor.selectedWidget);
  const selectedStory = useSelector((store: RootState) => store.stories.editor.selectedStory);
  const appState = useSelector((store: RootState) => store);
  const currentLocale = appState.appManager.currentLocale ?? 'en';
  const onDefaultLocale = useIsDefaultLanguageChoosen();

  const [isBlockFetchStories, setIsBlockFetchStories] = useState(!!Object.values(stories).length);

  useFetchStories(appId, groupId, isBlockFetchStories);

  useEffect(() => {
    setTimeout(() => {
      setIsBlockFetchStories(false);
    }, 0);
  }, []);

  const groups = useSelector((store: RootState) => store.groups.groups);
  const currentGroup = groups.find((group) => group.id === groupId);

  const handleToggleStory = (id: string) => () => {
    dispatch(storiesSlice.actions.selectStory(id));
    dispatch(storiesSlice.actions.selectStoryWidget(''));
  };

  const cardSize = useCardSize();

  const [isControlDown, setIsControlDown] = useState(false);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.keyCode === CMD_KEY_CODE || event.keyCode === CONTROL_KEY_CODE) {
        setIsControlDown(true);
      }

      const activeElement = document.activeElement?.tagName;

      if (isControlDown && (activeElement === 'BODY' || activeElement === 'DIV')) {
        switch (event.code) {
          case 'KeyC':
            dispatch(
              storiesSlice.actions.copyWidget({
                storyId: selectedStory,
                widgetId: selectedWidget
              })
            );
            break;
          case 'KeyV':
            dispatch(storiesSlice.actions.pasteWidgetFromBuffer(selectedStory));
            break;
        }
      } else if (
        (event.code === 'Backspace' || event.code === 'Delete') &&
        // @ts-ignore
        event.target.localName !== 'input' &&
        // @ts-ignore
        event.target.localName !== 'textarea'
      ) {
        dispatch(storiesSlice.actions.removeStoryWidget());
      }
    },
    [dispatch, isControlDown, selectedStory, selectedWidget]
  );

  const handleKeyUp = useCallback((event: KeyboardEvent) => {
    if (event.keyCode === CMD_KEY_CODE || event.keyCode === CONTROL_KEY_CODE) {
      setIsControlDown(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  useEffect(() => {
    document.addEventListener('keyup', handleKeyUp);
    return () => {
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyUp]);

  const handleEditorClick = useCallback(
    (e: any) => {
      if (
        !e.nativeEvent.path.some(
          (item: any) => item.classList && item.classList.contains('StoryPreview')
        )
      ) {
        dispatch(storiesSlice.actions.selectStoryWidget(''));
      }
    },
    [dispatch]
  );

  if (
    Object.values(stories).length === 0 &&
    (state.status === 'pending' || state.status === 'idle')
  ) {
    return (
      <SkeletonTheme baseColor="#18182E" highlightColor="#0e0e2a">
        <section className={b({ skeleton: true })}>
          <div className={b('titleContainer')}>
            <Skeleton height={40} style={{ marginRight: 20, borderRadius: 12 }} width={138} />
            <Skeleton height={36} style={{ borderRadius: 12 }} width={84} />
          </div>

          <div className={b('storiesSkeleton')}>
            {Array.from(Array(4)).map(() => (
              <div className={b('carousel-item')}>
                <div
                  className={b('card', { skeleton: true })}
                  style={{
                    width: cardSize.width,
                    height: cardSize.height
                  }}
                >
                  <Skeleton height="100%" width="100%" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </SkeletonTheme>
    );
  }

  return (
    // eslint-disable-next-line
    <section className={b()} onClick={handleEditorClick}>
      <div className={b('titleContainer')}>
        <p className={b('title')}>{currentGroup?.title}</p>
        <span className={b('counter')}>
          {Object.values(stories).length} {t('editor.stories')}
        </span>
      </div>

      <SimpleBar
        className={b('storiesContainer')}
        scrollableNodeProps={{
          className: b('stories-carousel', { pending: stories && state.status === 'pending' })
        }}
      >
        {' '}
        {Object.values(stories)
          .sort((storyA, storyB) => (storyA.position < storyB.position ? -1 : 1))
          .map((story) => (
            <div className={b('carousel-item')} key={story.id}>
              {story.id === selectedStory ? (
                <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
                  <div
                    className={b('card', {
                      noBorderRadius: story.id === selectedStory,
                      selected:
                        story.id === selectedStory && !story.storyData[currentLocale].is_hidden
                    })}
                    style={{
                      width: cardSize.width,
                      height: cardSize.height
                    }}
                  >
                    <StoryEditor />

                    {story.storyData[currentLocale].is_hidden && !onDefaultLocale && (
                      <StoryHiddenMessage selected={story.id === selectedStory} />
                    )}
                  </div>
                </ErrorBoundary>
              ) : (
                <button
                  className={b('card')}
                  style={{
                    width: cardSize.width,
                    height: cardSize.height
                  }}
                  onClick={handleToggleStory(story.id)}
                >
                  <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
                    <StoryPreview story={story} />
                  </ErrorBoundary>

                  {story.storyData[currentLocale].is_hidden && !onDefaultLocale && (
                    <StoryHiddenMessage />
                  )}
                </button>
              )}
            </div>
          ))}
        <div className={b('carousel-item')}>
          <div
            className={b('card')}
            style={{
              width: cardSize.width,
              height: cardSize.height
            }}
          >
            {onDefaultLocale ? (
              <AddStory editorVariant />
            ) : (
              <StoryCardMessage text={t('editor.noCreateStories')} />
            )}
          </div>
        </div>
      </SimpleBar>
    </section>
  );
};

export default EditorStories;
