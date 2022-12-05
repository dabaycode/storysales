import React, { useEffect, useCallback, useState, useMemo } from 'react';
import block from 'bem-cn';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import { ErrorBoundary } from 'react-error-boundary';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { useParams } from 'react-router-dom';
import SimpleBar from 'simplebar-react';
import { nanoid } from 'nanoid';
import { useTranslation } from 'react-i18next';
import { StoryCardMessage, StoryHiddenMessage } from '@features/stories/components';
import { useFetchStories, useIsDefaultLanguageChoosen } from '@features/stories/hooks';
import { checkIsNotInput } from '@features';
import { SaveStatus, Story } from '@features/stories/types';
import { useCardSize, useDebounce } from '@hooks';
import { StoryRenderingFallback } from '../../components/StoryRenderingFallback/StoryRenderingFallback';
import { fetchSaveStory, storiesSlice } from '../../storiesSlice';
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

  const status = useSelector((store: RootState) => store.stories.status);
  const changedObjects = useSelector((store: RootState) => store.stories.editor.changedObjects);
  const stories = useSelector((store: RootState) => store.stories.stories);
  const selectedWidgetIds = useSelector(
    (store: RootState) => store.stories.editor.selectedWidgetIds
  );
  const selectedStoryId = useSelector((store: RootState) => store.stories.editor.selectedStoryId);
  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale) ?? 'en';
  const onDefaultLocale = useIsDefaultLanguageChoosen();

  const [isBlockFetchStories, setIsBlockFetchStories] = useState(!!Object.values(stories).length);

  useFetchStories(appId, groupId, isBlockFetchStories);

  useEffect(() => {
    setTimeout(() => {
      setIsBlockFetchStories(false);
    }, 0);
  }, []);

  const selectedStory = selectedStoryId ? stories[selectedStoryId] : null;
  const selectedStoryChanged = useDebounce(selectedStory);

  const [isSavePrevented, setIsSavePrevented] = useState(true);

  useEffect(() => {
    setIsSavePrevented(true);
  }, [selectedStoryId]);

  useEffect(() => {
    if (selectedStoryChanged && !isSavePrevented) {
      dispatch(
        storiesSlice.actions.addChangedObject({
          id: nanoid(),
          storyId: selectedStoryChanged.id,
          saveStatus: SaveStatus.NOT_SAVED
        })
      );
    } else {
      setIsSavePrevented(false);
    }
  }, [selectedStoryChanged]);

  useEffect(() => {
    const notSavedStories = changedObjects.filter(
      (item) => item.saveStatus === SaveStatus.NOT_SAVED
    );

    notSavedStories.forEach((storyObj) => {
      const story = stories[storyObj.storyId];

      dispatch(
        fetchSaveStory({
          appId,
          groupId,
          story,
          changedObjectId: storyObj.id
        })
      );
    });
  }, [changedObjects]);

  const groups = useSelector((store: RootState) => store.groups.groups);
  const currentGroup = groups.find((group) => group.id === groupId);

  const handleToggleStory = useCallback(
    (story: Story) => () => {
      dispatch(storiesSlice.actions.setSelectedStoryId(story.id));
      dispatch(storiesSlice.actions.setSelectedStoryWidgetIds([]));
    },
    []
  );

  const cardSize = useCardSize();

  const [keyPressed, setKeyPressed] = useState<string | null>(null);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.keyCode === CMD_KEY_CODE || event.keyCode === CONTROL_KEY_CODE) {
        setKeyPressed('CONTROL');
      } else if (event.key === 'Alt') {
        setKeyPressed('ALT');
      } else if (event.key === 'Shift') {
        setKeyPressed('SHIFT');
      }

      const activeElement = document.activeElement?.tagName;

      if (keyPressed === 'CONTROL' && (activeElement === 'BODY' || activeElement === 'DIV')) {
        switch (event.code) {
          case 'KeyC':
            if (selectedStoryId && selectedWidgetIds.length) {
              dispatch(
                storiesSlice.actions.copyWidgets({
                  storyId: selectedStoryId,
                  widgetIds: selectedWidgetIds
                })
              );
            }

            break;
          case 'KeyV':
            if (selectedStoryId) {
              dispatch(storiesSlice.actions.pasteWidgetsFromBuffer(selectedStoryId));
            }
            break;
        }
      } else if (
        (event.code === 'Backspace' || event.code === 'Delete') &&
        checkIsNotInput(event)
      ) {
        dispatch(storiesSlice.actions.removeStoryWidgets());
      }
    },
    [dispatch, keyPressed, selectedStoryId, selectedWidgetIds]
  );

  const handleKeyUp = useCallback((event: KeyboardEvent) => {
    if (
      event.keyCode === CMD_KEY_CODE ||
      event.keyCode === CONTROL_KEY_CODE ||
      event.key === 'Alt' ||
      event.key === 'Shift'
    ) {
      setKeyPressed(null);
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
          (item: any) =>
            item.classList &&
            (item.classList.contains('StoryPreview') ||
              item.classList.contains('StoryEditor') ||
              item.classList.contains('EditorStories__card'))
        )
      ) {
        dispatch(storiesSlice.actions.setSelectedStoryWidgetIds([]));
        dispatch(storiesSlice.actions.setKeepRatio(false));
      }
    },
    [dispatch]
  );

  const renderStory = useCallback(
    (story: Story) => {
      const isSelected = story.id === selectedStoryId;

      if (isSelected) {
        return (
          <div
            className={b('card', {
              noBorderRadius: true,
              selected: !story.storyData[currentLocale].is_hidden
            })}
            style={{
              width: cardSize.width,
              height: cardSize.height
            }}
          >
            <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
              <StoryEditor
                isAltPressed={keyPressed === 'ALT'}
                isShiftPressed={keyPressed === 'SHIFT'}
              />
            </ErrorBoundary>
            {story.storyData[currentLocale].is_hidden && !onDefaultLocale && (
              <StoryHiddenMessage selected />
            )}
          </div>
        );
      }

      return (
        <button
          className={b('card')}
          style={{
            width: cardSize.width,
            height: cardSize.height
          }}
          onClick={handleToggleStory(story)}
        >
          <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
            <StoryPreview story={story} />
          </ErrorBoundary>

          {story.storyData[currentLocale].is_hidden && !onDefaultLocale && <StoryHiddenMessage />}
        </button>
      );
    },
    [cardSize.height, cardSize.width, currentLocale, onDefaultLocale, selectedStoryId, keyPressed]
  );

  const storiesArr = Object.values(stories).sort((storyA, storyB) =>
    storyA.position < storyB.position ? -1 : 1
  );
  const storiesCount = useMemo(() => storiesArr.length, [storiesArr.length]);

  if (storiesCount === 0 && (status === 'pending' || status === 'idle')) {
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
    <section className={b()} onMouseDown={handleEditorClick}>
      <div className={b('titleContainer')}>
        <p className={b('title')}>{currentGroup?.title}</p>
        <span className={b('counter')}>
          {storiesCount} {t('editor.stories')}
        </span>
      </div>

      <SimpleBar
        className={b('storiesContainer')}
        scrollableNodeProps={{
          className: b('stories-carousel', {
            pending: stories && status === 'pending'
          })
        }}
      >
        {storiesArr.map((story) => (
          <div className={b('carousel-item')} key={story.id}>
            {renderStory(story)}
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
