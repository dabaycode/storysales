import React, { useEffect, useCallback, useState, useMemo, useRef } from 'react';
import block from 'bem-cn';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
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
  useCurrentStoriesType,
  useFetchStories,
  useGetCurrentGroup,
  useGetStoriesParams,
  useIsDefaultLanguageChoosen,
  useLogicModeOff,
  useSaveChanges,
  useSaveLastPosition,
  useStoriesSize
} from '@features/stories/hooks';
import {
  checkIsNotInput,
  getReducedValue,
  GroupsType,
  SIZE_PRESETS,
  STORY_HEIGHT,
  STORY_HEIGHT_HD,
  StoryEditorPreview,
  Templates
} from '@features';
import {
  EditorMode,
  EditorStoriesMode,
  EditorWidgetObjectType,
  ScheduleTimeType,
  Story,
  StorySize
} from '@features/stories/types';
import { StoryEditorAction, useStoryEditor, useStoryEditorDispatch } from '@modules';
import { useCardScale, useCardSize } from '@hooks';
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
const INIT_BACKGROUND_TOP = 20;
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
    selectedLayersGroupId,
    editorMode,
    scheduleLayersGroupId
  } = useGetStoriesParams(type);

  const containerRef = useRef<HTMLDivElement>(null);

  const currentGroup = useGetCurrentGroup(type, templateId ?? groupId, !!templateId);
  const [storiesSize, setStoriesSize] = useStoriesSize(currentGroup, appId, templateId);
  const currentStoriesType = useCurrentStoriesType(type ?? GroupsType.GROUP);

  const selectedStoryId = selectedLayersGroupId
    ? stories[selectedLayersGroupId].activeLayerId
    : null;

  const storyEditorState = useStoryEditor();
  const storyEditorDispatch = useStoryEditorDispatch();
  const selectedWidgetIds = storyEditorState?.selectedWidgetsIds ?? [];

  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale) ?? 'en';
  const onDefaultLocale = useIsDefaultLanguageChoosen();
  const shareStoryId = useSelector((store: RootState) => store.stories.editor.shareStoryId);
  const storiesSaveStatus = useSelector(
    (store: RootState) => store[currentStoriesType].savingStatus
  );
  const lastPublishedStoryId = useSelector(
    (store: RootState) => store.stories.editor.lastPublishedStoryId
  );

  const currentSizePreset = useMemo(() => {
    if (!currentGroup?.settings?.sizePreset) {
      return null;
    }

    return SIZE_PRESETS[currentGroup.settings.sizePreset];
  }, [currentGroup?.settings?.sizePreset]);

  useFetchStories({ type, appId, groupId, templateId });
  useSaveChanges(changedObjects, stories, appId, groupId, templateId);
  useLogicModeOff({
    appId,
    currentGroup,
    selectedLayersGroupId,
    selectedStoryId,
    type
  });
  useSaveLastPosition({
    appId,
    currentGroup,
    type
  });

  const activeLayer = useMemo(() => {
    if (selectedLayersGroupId && selectedStoryId) {
      return stories[selectedLayersGroupId].layers[selectedStoryId];
    }

    return null;
  }, [selectedLayersGroupId, selectedStoryId]);

  const layerGroupsArr = Object.values(stories).sort((storyA: any, storyB: any) =>
    storyA.position < storyB.position ? -1 : 1
  );

  useEffect(() => {
    storyEditorDispatch &&
      storyEditorDispatch({
        type: StoryEditorAction.SET_STORY,
        payload: activeLayer
      });
  }, [selectedStoryId]);

  const currentStoriesSlice = useCurrentStoriesSlice(type);

  const handleToggleStory = useCallback(
    (story: Story) => () => {
      dispatch(currentStoriesSlice.actions.setSelectedLayersGroupId(story.layerData.layersGroupId));
      dispatch(currentStoriesSlice.actions.setEditorMode(EditorMode.DESIGN));

      if (storyEditorDispatch && selectedLayersGroupId) {
        storyEditorDispatch({
          type: StoryEditorAction.SET_STORY,
          payload: story
        });

        storyEditorDispatch({
          type: StoryEditorAction.SET_SELECTED_WIDGETS_IDS,
          payload: []
        });
      }
    },
    [currentStoriesSlice.actions, dispatch, selectedLayersGroupId, stories, storyEditorDispatch]
  );
  const cardSize = useCardSize({
    containerRef,
    widthRatio: storiesSize === StorySize.LARGE ? LARGE_WIDTH_SIZE_INDEX : undefined,
    heightRatio:
      storiesSize === StorySize.LARGE &&
        (type === GroupsType.ONBOARDING || category === Templates.Category.ONBOARDING)
        ? BACKGROUND_HEIGHT_SIZE_INDEX
        : undefined,
    isLarge: storiesSize === StorySize.LARGE,
    storyWidth: currentSizePreset?.width,
    storyHeight: currentSizePreset?.height
  });

  const editorSize = useCardSize({
    containerRef,
    storyWidth: currentSizePreset?.width,
    storyHeight: currentSizePreset?.height,
    widthRatio: EDITOR_RATIO_INDEX
  });

  const backgroundSize = useCardSize({
    containerRef,
    heightRatio: BACKGROUND_HEIGHT_SIZE_INDEX,
    storyWidth: currentSizePreset?.width,
    storyHeight: currentSizePreset?.height,
    isLarge: true
  });

  const cardTop = getReducedValue(
    (storiesSize === StorySize.LARGE &&
      (type === GroupsType.ONBOARDING || category === Templates.Category.ONBOARDING)
      ? LARGE_CARD_TOP_INIT
      : SMALL_CARD_TOP_INIT) * cardSize.width,
    CARD_WIDTH_INIT
  );

  const cardScale = useCardScale({
    storyWidth: editorSize.width,
    presetWidth: currentSizePreset?.width
  });

  const cardScaleMemo = useMemo(() => cardScale, [cardScale]);
  const cardTopMemo = useMemo(() => cardTop, [cardTop]);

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
        storyEditorDispatch &&
          storyEditorDispatch({ type: StoryEditorAction.REMOVE_SELECTED_STORY_WIDGETS });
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
        storyEditorDispatch &&
          storyEditorDispatch({
            type: StoryEditorAction.SET_SELECTED_WIDGETS_IDS,
            payload: []
          });
      }
    },
    [storyEditorDispatch]
  );

  const setWidgetAlternativePosition = useCallback(
    (
      widget: EditorWidgetObjectType,
      layersGroupId: string,
      storyId: string,
      newSize: StorySize
    ) => {
      let newWidget = widget;
      if (
        widget.editorPosition.alternative?.x !== undefined &&
        widget.editorPosition.alternative?.y !== undefined &&
        widget.position.alternative?.x !== undefined &&
        widget.position.alternative?.y !== undefined
      ) {
        newWidget = {
          ...widget,
          position: {
            ...widget.position,
            x: widget.position.alternative.x,
            y: widget.position.alternative.y,
            alternative: {
              x: widget.position.x,
              y: widget.position.y
            }
          },
          editorPosition: {
            ...widget.editorPosition,
            x: widget.editorPosition.alternative.x,
            y: widget.editorPosition.alternative.y,
            alternative: {
              x: widget.editorPosition.x,
              y: widget.editorPosition.y
            }
          }
        };
      } else {
        newWidget = {
          ...widget,
          position: {
            ...widget.position,
            alternative: {
              x: widget.position.x,
              y: widget.position.y
            }
          },
          editorPosition: {
            ...widget.editorPosition,
            alternative: {
              x: widget.editorPosition.x,
              y: widget.editorPosition.y
            }
          }
        };
      }

      if (
        newSize === StorySize.SMALL &&
        newWidget.editorPosition.y + newWidget.editorPosition.origin.height > STORY_HEIGHT &&
        newWidget.position.y + newWidget.position.origin.height > STORY_HEIGHT_HD
      ) {
        newWidget = {
          ...newWidget,
          position: {
            ...newWidget.position,
            y: STORY_HEIGHT_HD - newWidget.position.origin.height,
            origin: {
              ...newWidget.position.origin,
              y: STORY_HEIGHT_HD - newWidget.position.origin.height
            }
          },
          editorPosition: {
            ...newWidget.editorPosition,
            y: STORY_HEIGHT - newWidget.editorPosition.origin.height,
            origin: {
              ...newWidget.editorPosition.origin,
              y: STORY_HEIGHT - newWidget.editorPosition.origin.height
            }
          }
        };
      }

      dispatch(
        currentStoriesSlice.actions.updateStoryWidget({
          storyId,
          widgetId: newWidget.id,
          layersGroupId,
          widget: newWidget,
          needToSaveImage: false
        })
      );
    },
    [currentStoriesSlice.actions, dispatch]
  );

  const handleChangeStoriesSize = useCallback(
    (size: StorySize) => {
      if (size !== storiesSize && storiesSaveStatus === 'saved') {
        layerGroupsArr.forEach((story) => {
          for (const layerId in story.layers) {
            if (Object.prototype.hasOwnProperty.call(story.layers, layerId)) {
              story.layers[layerId].widgets.forEach((widget: EditorWidgetObjectType) => {
                setWidgetAlternativePosition(
                  widget,
                  story.layers[layerId].layerData.layersGroupId,
                  story.layers[layerId].id,
                  size
                );
              });
            }
          }
        });

        setStoriesSize(size);
      }
    },
    [storiesSize, storiesSaveStatus, layerGroupsArr, setStoriesSize, setWidgetAlternativePosition]
  );

  const backgroundTop = getReducedValue(
    INIT_BACKGROUND_TOP * backgroundSize.width,
    CARD_WIDTH_INIT
  );

  const backgroundTopMemo = useMemo(() => backgroundTop, [backgroundTop]);

  const renderStory = useCallback(
    (story: Story) => {
      const isSelected = selectedLayersGroupId === story.layerData.layersGroupId;

      if (isSelected) {
        return (
          <StoryEditor
            backgroundSize={backgroundSize}
            backgroundTop={backgroundTopMemo}
            cardHeight={cardSize.height}
            cardTop={0}
            cardWidth={cardSize.width}
            editorSize={editorSize}
            groupType={type}
            innerClassName={b('card', {
              noBorderRadius: isSelected,
              selected: isSelected
            })}
            isAltPressed={keyPressed === 'ALT'}
            isChangeSizeDisabled={storiesSaveStatus !== 'saved'}
            isHidden={story.storyData[currentLocale].is_hidden && !onDefaultLocale}
            isReadOnly={!isSelected || editorMode === EditorMode.LOGIC}
            isSelected={isSelected}
            isShiftPressed={keyPressed === 'SHIFT'}
            key={story.id}
            presetHeight={currentSizePreset?.height}
            presetWidth={currentSizePreset?.width}
            scale={cardScaleMemo}
            storiesSize={storiesSize}
            storyPreview={story}
            templateCategory={category}
            onStoriesSizeChange={handleChangeStoriesSize}
            onToggleStory={handleToggleStory(story)}
          />
        );
      }

      return (
        <StoryEditorPreview
          backgroundSize={backgroundSize}
          backgroundTop={backgroundTopMemo}
          cardHeight={cardSize.height}
          cardTop={0}
          cardWeight={cardSize.width}
          innerClassName={b('card')}
          isHidden={story.storyData[currentLocale].is_hidden && !onDefaultLocale}
          isLarge={
            (storiesSize === StorySize.LARGE && type === GroupsType.ONBOARDING) ||
            category === Templates.Category.ONBOARDING
          }
          isOnboarding={
            type === GroupsType.ONBOARDING || category === Templates.Category.ONBOARDING
          }
          scale={cardScaleMemo}
          story={story}
          onToggleStory={handleToggleStory(story)}
        />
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
              <div className={b('carousel-item')} key={`cardSkelet-${index}`}>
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

        <div className={b('scrolllContainer')} ref={containerRef}>
          <SimpleBar
            className={b('storiesContainer', {
              noTitle: !isShowTitle && false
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
                  height: cardSize.height
                  // top: cardTop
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
        </div>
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
          groupId={groupId}
          isAfterPublish={shareStoryId === lastPublishedStoryId}
          isOpen
          storyId={shareStoryId}
          theme="dark"
          type={type}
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
