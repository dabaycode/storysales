import React, { useEffect, useCallback, useState, useMemo } from 'react';
import block from 'bem-cn';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import { ErrorBoundary } from 'react-error-boundary';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { useParams } from 'react-router-dom';
import SimpleBar from 'simplebar-react';
import { useTranslation } from 'react-i18next';
import { StoryCardMessage, StoryScheduleModal } from '@features/stories/components';
import {
  useFetchStories,
  useIsDefaultLanguageChoosen,
  useLogicModeOff
} from '@features/stories/hooks';
import {
  checkIsNotInput,
  fetchUpdateOnboarding,
  getReducedValue,
  GroupsType,
  STORY_HEIGHT
} from '@features';
import {
  EditorMode,
  SaveStatus,
  ScheduleTimeType,
  Story,
  StorySize,
  WidgetElemetsSizes
} from '@features/stories/types';
import { WidgetObjectType } from '@storysdk/react';
import { WidgetsToImage } from '@features/stories/consts';
import { useCardSize, useDebounce } from '@hooks';
import { StoryRenderingFallback } from '../../components/StoryRenderingFallback/StoryRenderingFallback';
import {
  fetchSaveStory,
  fetchSaveWidgetImage,
  fetchUpdateLayersGroupSchedule,
  storiesSlice
} from '../../storiesSlice';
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

export const EditorStories: React.FC = () => {
  const dispatch = useAppDispatch();
  const { appId, groupId, type } = useParams<{
    groupId: string;
    appId: string;
    type: GroupsType;
  }>();

  const { t } = useTranslation();

  const status = useSelector((store: RootState) => store.stories.status);
  const changedObjects = useSelector((store: RootState) => store.stories.editor.changedObjects);
  const stories = useSelector((store: RootState) => store.stories.stories);

  const selectedWidgetIds = useSelector(
    (store: RootState) => store.stories.editor.selectedWidgetIds
  );
  const selectedLayersGroupId = useSelector(
    (store: RootState) => store.stories.editor.selectedLayersGroupId
  );
  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale) ?? 'en';
  const editorMode = useSelector((store: RootState) => store.stories.editor.editorMode);
  const scheduleLayersGroupId = useSelector(
    (store: RootState) => store.stories.editor.scheduleLayersGroupId
  );
  const onDefaultLocale = useIsDefaultLanguageChoosen();

  const selectedStoryId = selectedLayersGroupId
    ? stories[selectedLayersGroupId].activeLayerId
    : null;

  const [isBlockFetchStories, setIsBlockFetchStories] = useState(!!Object.values(stories).length);

  const activeLayer = useMemo(() => {
    if (selectedLayersGroupId && selectedStoryId) {
      return stories[selectedLayersGroupId].layers[selectedStoryId];
    }

    return null;
  }, [selectedLayersGroupId, selectedStoryId]);

  useFetchStories(appId, groupId, isBlockFetchStories);

  useEffect(() => {
    setTimeout(() => {
      setIsBlockFetchStories(false);
    }, 0);
  }, []);

  const changedObjectsDebounced = useDebounce(changedObjects, 100);

  const groups = useSelector((store: RootState) => store.groups.groups);
  const onboardings = useSelector((store: RootState) => store.onboardings.onboardings);

  const groupList = type === GroupsType.GROUP ? groups : onboardings;
  const currentGroup = groupList.find((group) => group.id === groupId);

  const [storiesSize, setStoriesSize] = useState<StorySize>(
    currentGroup?.settings?.storiesSize ?? StorySize.LARGE
  );

  const layerGroupsArr = Object.values(stories).sort((storyA, storyB) =>
    storyA.position < storyB.position ? -1 : 1
  );

  useEffect(() => {
    if (
      type === GroupsType.ONBOARDING &&
      currentGroup &&
      currentGroup.settings?.storiesSize !== storiesSize
    ) {
      dispatch(
        fetchUpdateOnboarding({
          appId,
          groupId,
          active: true,
          title: currentGroup.title,
          startTime: currentGroup.startDate,
          endTime: currentGroup.endDate,
          noNotification: true,
          settings: {
            ...currentGroup.settings,
            storiesSize
          }
        })
      );
    }
  }, [type, storiesSize]);

  useEffect(() => {
    if (currentGroup && currentGroup.settings?.storiesSize !== storiesSize) {
      setStoriesSize(currentGroup?.settings?.storiesSize ?? StorySize.LARGE);
    }
  }, [currentGroup]);

  useEffect(() => {
    const notSavedStoryObjects = changedObjectsDebounced
      .filter((item) => item.saveStatus === SaveStatus.NOT_SAVED)
      .reduce(
        (acc: { [layersGroupId: string]: { widgetId: string | null; storyId: string } }, item) => {
          acc[item.layersGroupId] = {
            widgetId: item.widgetId ?? null,
            storyId: item.storyId
          };

          return acc;
        },
        {}
      );

    for (const layersGroupId in notSavedStoryObjects) {
      if (Object.prototype.hasOwnProperty.call(notSavedStoryObjects, layersGroupId)) {
        const story = stories[layersGroupId].layers[notSavedStoryObjects[layersGroupId].storyId];

        if (notSavedStoryObjects[layersGroupId].widgetId) {
          const widget = stories[layersGroupId].layers[
            notSavedStoryObjects[layersGroupId].storyId
          ].widgets.find((w) => w.id === notSavedStoryObjects[layersGroupId].widgetId);

          if (widget) {
            let sizes: WidgetElemetsSizes | undefined;
            if (WidgetsToImage.includes(widget.content.type)) {
              const widgetElement = document.querySelector(`#${widget.id}`);

              if (widgetElement) {
                const title = widgetElement.querySelector('.StorySdk-widgetTitle') as HTMLElement;
                const answers = widgetElement.querySelectorAll(
                  '.StorySdk-widgetAnswerTitle'
                ) as NodeListOf<HTMLElement>;

                sizes = {
                  widget: {
                    width: widgetElement.clientWidth,
                    height: widgetElement.clientHeight
                  },
                  title: {
                    width: title ? title.clientWidth : 0,
                    height: title ? title.clientHeight : 0,
                    fontSize: title ? parseInt(title.style.fontSize, 10) : 0
                  }
                };

                answers.forEach((answer) => {
                  const answerId = answer.dataset.id;

                  if (!answerId || !sizes) return;

                  sizes.answers = sizes.answers || {};

                  sizes.answers[answerId] = {
                    width: answer.clientWidth,
                    height: answer.clientHeight,
                    fontSize: parseInt(answer.style.fontSize, 10)
                  };
                });
              }
            }

            dispatch(
              fetchSaveWidgetImage({
                appId,
                groupId,
                story,
                widget,
                sizes
              })
            );
          }
        } else {
          dispatch(
            fetchSaveStory({
              appId,
              groupId,
              story
            })
          );
        }
      }
    }
  }, [changedObjectsDebounced]);

  const handleToggleStory = useCallback(
    (story: Story) => () => {
      dispatch(storiesSlice.actions.setSelectedLayersGroupId(story.layerData.layersGroupId));
      dispatch(storiesSlice.actions.setSelectedStoryWidgetIds([]));
    },
    []
  );

  const cardSize = useCardSize(
    storiesSize === StorySize.LARGE ? LARGE_WIDTH_SIZE_INDEX : undefined,
    storiesSize === StorySize.LARGE && type === GroupsType.ONBOARDING
      ? BACKGROUND_HEIGHT_SIZE_INDEX
      : undefined,
    storiesSize === StorySize.LARGE
  );

  const cardTop = getReducedValue(
    (storiesSize === StorySize.LARGE && type === GroupsType.ONBOARDING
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
                storiesSlice.actions.copyWidgets({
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
                storiesSlice.actions.pasteWidgetsFromBuffer({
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
        e.nativeEvent?.path?.some(
          (item: any) =>
            item.classList &&
            (item.classList.contains('StoryPreview') ||
              item.classList.contains('StoryEditor') ||
              item.classList.contains('EditorStories__card'))
        )
      ) {
        dispatch(storiesSlice.actions.setSelectedStoryWidgetIds([]));
      }
    },
    [dispatch]
  );

  const updateWidget = useCallback(
    (widget: any, storyId: string) => {
      if (widget.position.y > STORY_HEIGHT) {
        const newWidget = {
          ...widget,
          position: {
            ...widget.position,
            y: STORY_HEIGHT - widget.position.origin.height,
            origin: {
              ...widget.position.origin,
              y: STORY_HEIGHT - widget.position.origin.height
            }
          }
        };

        dispatch(
          storiesSlice.actions.updateStoryWidget({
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

  const handleChangeStoriesSize = (size: StorySize) => {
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
  };

  useLogicModeOff({
    appId,
    currentGroup,
    selectedLayersGroupId,
    selectedStoryId
  });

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

  const isShowTitle = !(selectedStoryId && type === GroupsType.ONBOARDING);

  const handleSaveSchedule = (layersGroupId: string, time: ScheduleTimeType) => {
    dispatch(
      fetchUpdateLayersGroupSchedule({
        appId,
        groupId,
        layersGroupId,
        time
      })
    );

    dispatch(storiesSlice.actions.setScheduleLayersGroupId(null));
  };

  const handleCloseScheduleClick = () => {
    dispatch(storiesSlice.actions.setScheduleLayersGroupId(null));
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
    </>
  );
};

export default EditorStories;
