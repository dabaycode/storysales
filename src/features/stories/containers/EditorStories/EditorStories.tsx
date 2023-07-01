import React, { useEffect, useCallback, useState, useMemo } from 'react';
import block from 'bem-cn';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import { ErrorBoundary } from 'react-error-boundary';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { useParams } from 'react-router-dom';
import SimpleBar from 'simplebar-react';
import { useTranslation } from 'react-i18next';
import {
  StoryCardMessage,
  StoryScheduleModal,
  StoryShareModal
} from '@features/stories/components';
import {
  useCurrentStoriesSlice,
  useFetchStories,
  useGetCurrentGroup,
  useGetStoriesParams,
  useIsDefaultLanguageChoosen,
  useLogicModeOff,
  useSaveChanges,
  useStoriesSize
} from '@features/stories/hooks';
import {
  checkIsNotInput,
  getReducedValue,
  GroupsType,
  STORY_HEIGHT,
  STORY_HEIGHT_LARGE,
  Templates
} from '@features';
import {
  EditorMode,
  EditorStoriesMode,
  ScheduleTimeType,
  Story,
  StorySize
} from '@features/stories/types';
import { WidgetObjectType } from '@storysdk/react';
import { useCardSize } from '@hooks';
import { StoryRenderingFallback } from '../../components/StoryRenderingFallback/StoryRenderingFallback';
import { fetchUpdateLayersGroupSchedule, storiesSlice } from '../../storiesSlice';
import AddStory from '../AddStory/AddStory';
import { StoryEditor } from '../StoryEditor';
import './EditorStories.scss';

const b = block('EditorStories');

const CMD_KEY_CODE = 91;
const CONTROL_KEY_CODE = 17;
const LARGE_CARD_TOP_INIT = 20;
const SMALL_CARD_TOP_INIT = 86;
const EDITOR_RATIO_INDEX = 0.38;
export const CARD_WIDTH_INIT = 360;
export const LARGE_WIDTH_SIZE_INDEX = 0.338;
export const BACKGROUND_HEIGHT_SIZE_INDEX = 0.732;

interface EditorStoriesProps {
  mode?: EditorStoriesMode;
}

export const EditorStories: React.FC<EditorStoriesProps> = () => {
  const dispatch = useAppDispatch();

  const { appId, groupId, templateId, type, category } = useParams<{
    groupId?: string;
    templateId?: string;
    appId?: string;
    category?: Templates.Category;
    type: GroupsType;
  }>();

  const { t } = useTranslation();

  const {
    status,
    changedObjects,
    stories,
    selectedWidgetIds,
    selectedLayersGroupId,
    editorMode,
    scheduleLayersGroupId
  } = useGetStoriesParams(type);

  const currentGroup = useGetCurrentGroup(type, templateId ?? groupId, !!templateId);
  const [storiesSize, setStoriesSize] = useStoriesSize(currentGroup, appId, templateId);

  const selectedStoryId = selectedLayersGroupId
    ? stories[selectedLayersGroupId].activeLayerId
    : null;

  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale) ?? 'en';
  const onDefaultLocale = useIsDefaultLanguageChoosen();
  const appToken = useSelector((store: RootState) => store.appManager.sdkToken);
  const shareStoryId = useSelector((store: RootState) => store.stories.editor.shareStoryId);
  const lastPublishedStoryId = useSelector(
    (store: RootState) => store.stories.editor.lastPublishedStoryId
  );

  useFetchStories({ type, appId, groupId, templateId });
  useSaveChanges(changedObjects, stories, appId, groupId, templateId);
  useLogicModeOff({
    appId,
    currentGroup,
    selectedLayersGroupId,
    selectedStoryId
  });

  const activeLayer = useMemo(() => {
    if (selectedLayersGroupId && selectedStoryId) {
      return stories[selectedLayersGroupId].layers[selectedStoryId];
    }

    return null;
  }, [selectedLayersGroupId, selectedStoryId]);

  const layerGroupsArr = Object.values(stories).sort((storyA, storyB) =>
    storyA.position < storyB.position ? -1 : 1
  );

  const currentStoriesSlice = useCurrentStoriesSlice(type);

  const handleToggleStory = useCallback(
    (story: Story) => () => {
      dispatch(currentStoriesSlice.actions.setSelectedLayersGroupId(story.layerData.layersGroupId));
      dispatch(currentStoriesSlice.actions.setSelectedStoryWidgetIds([]));
    },
    []
  );

  const cardSize = useCardSize(
    storiesSize === StorySize.LARGE ? LARGE_WIDTH_SIZE_INDEX : undefined,
    storiesSize === StorySize.LARGE &&
      (type === GroupsType.ONBOARDING || category === Templates.Category.ONBOARDING)
      ? BACKGROUND_HEIGHT_SIZE_INDEX
      : undefined,
    storiesSize === StorySize.LARGE
  );

  const cardTop = getReducedValue(
    (storiesSize === StorySize.LARGE &&
      (type === GroupsType.ONBOARDING || category === Templates.Category.ONBOARDING)
      ? LARGE_CARD_TOP_INIT
      : SMALL_CARD_TOP_INIT) * cardSize.width,
    CARD_WIDTH_INIT
  );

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
            if (selectedStoryId && selectedLayersGroupId && selectedWidgetIds.length) {
              dispatch(
                currentStoriesSlice.actions.copyWidgets({
                  storyId: selectedStoryId,
                  widgetIds: selectedWidgetIds,
                  layersGroupId: selectedLayersGroupId
                })
              );
            }

            break;
          case 'KeyV':
            if (selectedStoryId && selectedLayersGroupId) {
              dispatch(
                currentStoriesSlice.actions.pasteWidgetsFromBuffer({
                  storyId: selectedStoryId,
                  layersGroupId: selectedLayersGroupId
                })
              );
            }
            break;
        }
      } else if (
        (event.code === 'Backspace' || event.code === 'Delete') &&
        checkIsNotInput(event)
      ) {
        dispatch(currentStoriesSlice.actions.removeStoryWidgets());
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
        e.nativeEvent?.path?.some(
          (item: any) =>
            item.classList &&
            (item.classList.contains('StoryPreview') ||
              item.classList.contains('StoryEditor') ||
              item.classList.contains('EditorStories__card'))
        )
      ) {
        dispatch(currentStoriesSlice.actions.setSelectedStoryWidgetIds([]));
      }
    },
    [dispatch]
  );

  const updateWidget = useCallback(
    (widget: any, storyId: string) => {
      const diffFromCenter =
        widget.position.y - (STORY_HEIGHT / 2 - widget.position.origin.height / 2);
      const diffFromBottom = STORY_HEIGHT - widget.position.y - widget.position.origin.height;

      let diff = (STORY_HEIGHT_LARGE - STORY_HEIGHT) / 2;

      if (diffFromBottom < 0) {
        diff = -diffFromBottom;
      }

      if (diffFromCenter >= 0) {
        const newWidget = {
          ...widget,
          position: {
            ...widget.position,
            y: widget.position.y - diff,
            origin: {
              ...widget.position.origin,
              y: widget.position.y - diff
            }
          }
        };

        dispatch(
          currentStoriesSlice.actions.updateStoryWidget({
            widgetId: newWidget.id,
            widget: newWidget,
            storyId,
            needToSaveImage: false
          })
        );
      }
    },
    [dispatch]
  );

  const handleChangeStoriesSize = useCallback(
    (size: StorySize) => {
      if (size === StorySize.SMALL && selectedStoryId) {
        layerGroupsArr.forEach((story) => {
          story.layers[selectedStoryId]?.widgets?.forEach((widget: WidgetObjectType) => {
            updateWidget(widget, story.layers[selectedStoryId].id);
          });

          for (const locale in story.layers[selectedStoryId]?.storyData) {
            if (
              Object.prototype.hasOwnProperty.call(story.layers[selectedStoryId].storyData, locale)
            ) {
              const storyDataWidgets = story.layers[selectedStoryId].storyData[locale].widgets;

              storyDataWidgets.forEach((widget: WidgetObjectType) => {
                updateWidget(widget, story.layers[selectedStoryId].id);
              });
            }
          }
        });
      }

      setStoriesSize(size);
    },
    [layerGroupsArr, selectedStoryId, setStoriesSize, updateWidget]
  );

  const editorSize = useCardSize(EDITOR_RATIO_INDEX);

  const renderStory = useCallback(
    (story: Story) => {
      const isSelected = story.id === selectedStoryId;

      return (
        <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
          <StoryEditor
            cardHeight={cardSize.height}
            cardTop={cardTop}
            cardWeight={cardSize.width}
            editorSize={editorSize}
            groupType={type}
            innerClassName={b('card', {
              noBorderRadius: isSelected,
              selected: isSelected
            })}
            isAltPressed={keyPressed === 'ALT'}
            isHidden={story.storyData[currentLocale].is_hidden && !onDefaultLocale}
            isReadOnly={!isSelected || editorMode === EditorMode.LOGIC}
            isSelected={isSelected}
            isShiftPressed={keyPressed === 'SHIFT'}
            storiesSize={storiesSize}
            story={story}
            templateCategory={category}
            onStoriesSizeChange={handleChangeStoriesSize}
            onToggleStory={handleToggleStory(story)}
          />
        </ErrorBoundary>
      );
    },
    [
      type,
      cardSize.height,
      cardSize.width,
      currentLocale,
      onDefaultLocale,
      selectedStoryId,
      keyPressed,
      storiesSize,
      layerGroupsArr,
      editorSize
    ]
  );

  const storiesCount = useMemo(() => layerGroupsArr.length, [layerGroupsArr.length]);

  if (storiesCount === 0 && (status === 'pending' || status === 'idle')) {
    return (
      <SkeletonTheme baseColor="#18182E" highlightColor="#0e0e2a">
        <section className={b({ skeleton: true })}>
          <div className={b('titleContainer')}>
            <Skeleton height={40} style={{ marginRight: 20, borderRadius: 12 }} width={138} />
            <Skeleton height={36} style={{ borderRadius: 12 }} width={84} />
          </div>

          <div className={b('storiesSkeleton')}>
            {Array.from(Array(4)).map((_, index) => (
              <div className={b('carousel-item')} key={`cardSkeler-${index}`}>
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

  const isShowTitle = !(
    selectedStoryId &&
    (type === GroupsType.ONBOARDING || category === Templates.Category.ONBOARDING)
  );

  const handleSaveSchedule = (layersGroupId: string, time: ScheduleTimeType) => {
    if (!appId || !groupId) {
      return;
    }

    dispatch(
      fetchUpdateLayersGroupSchedule({
        appId,
        groupId,
        layersGroupId,
        time
      })
    );

    dispatch(currentStoriesSlice.actions.setScheduleLayersGroupId(null));
  };

  const handleCloseScheduleClick = () => {
    dispatch(currentStoriesSlice.actions.setScheduleLayersGroupId(null));
  };

  return (
    <>
      <section className={b()} onMouseDown={handleEditorClick}>
        {isShowTitle && (
          <div className={b('titleContainer')}>
            <p className={b('title')}>{currentGroup?.title}</p>
            <span className={b('counter')}>
              {storiesCount} {t('editor.stories')}
            </span>
          </div>
        )}

        <SimpleBar
          className={b('storiesContainer', {
            noTitle: !isShowTitle
          })}
          scrollableNodeProps={{
            className: b('stories-carousel', {
              pending: stories && status === 'pending'
            })
          }}
        >
          {layerGroupsArr.map((story) => (
            <div className={b('carousel-item')} key={story.id}>
              {renderStory(story.layers[story.activeLayerId])}
            </div>
          ))}
          <div className={b('carousel-item')}>
            <div
              className={b('card')}
              style={{
                width: cardSize.width,
                height: cardSize.height,
                top: cardTop
              }}
            >
              {onDefaultLocale ? (
                <AddStory isEditorMode type={type} />
              ) : (
                <StoryCardMessage text={t('editor.noCreateStories')} />
              )}
            </div>
          </div>
        </SimpleBar>
      </section>

      {!!activeLayer && selectedLayersGroupId && scheduleLayersGroupId && (
        <StoryScheduleModal
          endTime={activeLayer.storyData[currentLocale].end_time}
          handleSaveSchedule={handleSaveSchedule}
          isOpen={!!scheduleLayersGroupId}
          layersGroupId={selectedLayersGroupId}
          startTime={activeLayer.storyData[currentLocale].start_time}
          theme="dark"
          onClose={handleCloseScheduleClick}
        />
      )}

      {!!activeLayer && groupId && selectedLayersGroupId && shareStoryId && (
        <StoryShareModal
          appToken={appToken}
          groupId={groupId}
          isAfterPublish={shareStoryId === lastPublishedStoryId}
          isOpen
          storyId={shareStoryId}
          theme="dark"
          onClose={() => {
            dispatch(storiesSlice.actions.setShareStoryId(null));
            dispatch(currentStoriesSlice.actions.setLastPublishedStoryId(null));
          }}
        />
      )}
    </>
  );
};

export default EditorStories;
