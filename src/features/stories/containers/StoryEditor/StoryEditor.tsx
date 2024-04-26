import React, { useEffect, useRef, useState } from 'react';
import block from 'bem-cn';
import { ErrorBoundary } from 'react-error-boundary';
import {
  StoryHiddenMessage,
  StoryLimitedWidgets,
  StoryRenderingFallback
} from '@features/stories/components';
import {
  CARD_WIDTH_INIT,
  checkWidgetChanged,
  getInteractiveWidgetIds,
  getReducedValue,
  GroupsType,
  SizePresetKeys,
  Story,
  Templates,
  useGetAccessByFeature
} from '@features';
import {
  SelectedWidgetMode,
  StoryEditorAction,
  useStoryEditor,
  useStoryEditorDispatch
} from '@modules';
import { RootState, useAppDispatch } from '@store';
import _ from 'lodash';
import { useCurrentStoriesSlice, useCurrentStoriesType } from '@features/stories/hooks';
import { useParams } from 'react-router-dom';
import { WidgetsToImage } from '@features/stories/consts';
import { useSelector } from 'react-redux';
import { AppFeatures } from '@features/user/consts';
import { AppPlan } from '@features/user/types';
import { useDebounce, useGetUserSubscription } from '@hooks';
import largeIphoneMockup from '@images/iphone-15-mockup.svg';
import smallIphoneMockup from '@images/iphone-se-mockup.svg';
import StoryEditorInner from '../StoryEditorInner/StoryEditorInner';
import { StoryEditorBackground, StoryEditorSafeZones, StoryEditorSelect } from './_components';
import { StorySizeToogle } from './_components/StorySizeToogle';
import './StoryEditor.scss';

export type BondsType = {
  top: boolean;
  bottom: boolean;
};
interface StoryEditorProps {
  presetWidth: number;
  presetHeight: number;
  storyPreview?: Story;
  cardTop: number;
  backgroundTop?: number;
  currentSizePreset: SizePresetKeys;
  backgroundBorderRadius: number;
  innerBorderRadius: number;
  hiddenBorderRadius: number;
  innerClassName?: string;
  isAltPressed: boolean;
  isShiftPressed: boolean;
  isHidden: boolean;
  scale: number;
  groupType: GroupsType;
  templateCategory?: Templates.Category;
  isReadOnly?: boolean;
  isNoSelectable?: boolean;
  backgroundSize: {
    width: number;
    height: number;
  };
  editorSize: {
    width: number;
    height: number;
  };
  cardSize: {
    width: number;
    height: number;
  };
  onToggleStory?: () => void;
  onChangeSizePreset(sizePreset: SizePresetKeys, disableSizeSync?: boolean): void;
}

const PREVIEW_BORDER_RADIUS = 0;

const INIT_BACKGROUND_ELEMENT_STYLES = {
  topBarHeight: 73,
  bottomBarHeight: 73
};

const b = block('StoryEditor');

export const StoryEditor: React.FC<StoryEditorProps> = ({
  cardSize,
  cardTop,
  isHidden,
  scale,
  backgroundTop,
  isAltPressed,
  innerClassName,
  currentSizePreset,
  isShiftPressed,
  groupType,
  backgroundSize,
  editorSize,
  isReadOnly,
  innerBorderRadius,
  templateCategory,
  storyPreview,
  isNoSelectable,
  presetWidth,
  presetHeight,
  backgroundBorderRadius,
  hiddenBorderRadius,
  onToggleStory,
  onChangeSizePreset
}) => {
  const storyEditorRef = useRef<HTMLDivElement>(null);

  const { appId, groupId, type } = useParams<{
    appId?: string;
    groupId?: string;
    type: GroupsType;
  }>();
  const currentStoriesSlice = useCurrentStoriesSlice(type);
  const currentStoriesType = useCurrentStoriesType(type ?? GroupsType.GROUP);

  const isPickerOpen = useSelector(
    (store: RootState) => store[currentStoriesType].editor.isPickerOpen
  );

  const currentLocale = useSelector((store: RootState) => store.appManager.currentLocale);

  const dispatch = useAppDispatch();

  const isInteractiveWidgetsAvailable = useGetAccessByFeature({
    feature: AppFeatures.INTERACTIVE_WIDGETS
  });

  const subsription = useGetUserSubscription();

  const storyEditorState = useStoryEditor();
  const story = storyEditorState?.story ?? storyPreview;
  const selectedWidgetMode = storyEditorState?.selectedWidgetMode;
  const storyStateChanged = useDebounce(storyEditorState?.story, 100);
  const storyEditorDispatch = useStoryEditorDispatch();
  const isOnboarding =
    groupType === GroupsType.ONBOARDING || templateCategory === Templates.Category.ONBOARDING;
  const [isLayerMoving, setIsLayerMoving] = useState(false);

  const topBarHeight = getReducedValue(
    INIT_BACKGROUND_ELEMENT_STYLES.topBarHeight * backgroundSize.width,
    CARD_WIDTH_INIT
  );

  const bottomBarHeight = getReducedValue(
    INIT_BACKGROUND_ELEMENT_STYLES.bottomBarHeight * backgroundSize.width,
    CARD_WIDTH_INIT
  );

  const handleSelectChange = (ids: string[]) => {
    storyEditorDispatch?.({
      type: StoryEditorAction.SET_SELECTED_WIDGETS_IDS,
      payload: ids
    });
  };

  const [showBounds, setShowBounds] = useState<BondsType>({ top: false, bottom: false });

  const handleBoundsChange = (bounds: BondsType) => {
    if (bounds.top !== showBounds.top || bounds.bottom !== showBounds.bottom) {
      setShowBounds(bounds);
    }
  };

  useEffect(() => {
    storyEditorDispatch?.({
      type: StoryEditorAction.SET_STORY,
      payload: storyPreview
    });
  }, [storyPreview]);

  useEffect(() => {
    if (!storyStateChanged || storyStateChanged.id !== storyPreview?.id) {
      return;
    }

    if (!storyStateChanged.saveAll) {
      storyStateChanged.widgets.forEach((widget) => {
        const prevWidget = storyPreview?.widgets.find((w) => w.id === widget.id);
        const widgetHTML = document.getElementById(widget.id);
        const realWidth = widgetHTML?.offsetWidth;
        const realHeight = widgetHTML?.offsetHeight;

        if (prevWidget && !_.isEqual(widget, prevWidget)) {
          let updatedWidget = { ...widget };
          let stopSaveImage = false;
          let syncToLocales = false;

          if (realWidth && realHeight) {
            updatedWidget = {
              ...updatedWidget,
              positionByResolutions: {
                ...updatedWidget.positionByResolutions,
                [`${presetWidth}x${presetHeight}`]: {
                  ...updatedWidget.positionByResolutions[`${presetWidth}x${presetHeight}`],
                  realWidth,
                  realHeight
                }
              }
            };
          }

          // @ts-ignore
          if (updatedWidget.stopSaveImage) {
            stopSaveImage = true;
            // @ts-ignore
            delete updatedWidget.stopSaveImage;
          }

          // @ts-ignore
          if (updatedWidget.syncToLocales) {
            syncToLocales = true;
            // @ts-ignore
            delete updatedWidget.syncToLocales;
          }

          dispatch(
            currentStoriesSlice.actions.updateStoryWidget({
              widgetId: widget.id,
              widget: updatedWidget,
              syncToLocales,
              needToSaveImage:
                WidgetsToImage.includes(widget.content.type) &&
                checkWidgetChanged(prevWidget, widget, presetWidth, presetHeight) &&
                !stopSaveImage
            })
          );
        } else if (!prevWidget) {
          let addedWidget = { ...widget };

          if (realWidth && realHeight) {
            addedWidget = {
              ...addedWidget,
              positionByResolutions: {
                ...addedWidget.positionByResolutions,
                [`${presetWidth}x${presetHeight}`]: {
                  ...addedWidget.positionByResolutions[`${presetWidth}x${presetHeight}`],
                  realWidth,
                  realHeight
                }
              }
            };
          }
          dispatch(currentStoriesSlice.actions.addStoryWidget(addedWidget));
        }
      });
    } else if (storyStateChanged.saveAll) {
      delete storyStateChanged.saveAll;

      dispatch(currentStoriesSlice.actions.updateStory(storyStateChanged));
    }
  }, [storyStateChanged]);

  if (!story) return null;

  const interactiveWidgetIds = getInteractiveWidgetIds(story.widgets);

  const currentBackgroundBorderRadius =
    type === GroupsType.GROUP && !story.background.isFilled ? 0 : backgroundBorderRadius;

  return (
    <>
      <div
        className={b({
          selected: true
        })}
        style={{
          width: editorSize.width,
          height: editorSize.height,
          cursor: isReadOnly && !isNoSelectable ? 'pointer' : undefined
        }}
        onClick={isReadOnly && !isNoSelectable ? onToggleStory : undefined}
      >
        {!isReadOnly && isOnboarding && (
          <StorySizeToogle
            size={currentSizePreset}
            onChange={(size: SizePresetKeys) => {
              onChangeSizePreset(size, story.widgets.length === 0);
            }}
          />
        )}

        <div
          className={b('backFilling')}
          style={{
            borderRadius: hiddenBorderRadius
          }}
        />

        <StoryEditorBackground
          backgroundSize={backgroundSize}
          backgroundTop={backgroundTop}
          borderRadius={isReadOnly ? PREVIEW_BORDER_RADIUS : currentBackgroundBorderRadius}
          cardHeight={
            !isOnboarding ? cardSize.height - topBarHeight - bottomBarHeight : cardSize.height
          }
          cardTop={!isOnboarding ? cardTop + topBarHeight : cardTop}
          isCentered
          isFilled={story?.background.isFilled && !isOnboarding}
          isLarge={isOnboarding}
          selectedStory={story}
        />

        <div className={b('protector')}>
          {(groupType === GroupsType.GROUP || groupType === GroupsType.ONBOARDING) &&
            !isInteractiveWidgetsAvailable &&
            interactiveWidgetIds.length > 0 &&
            subsription.plan !== AppPlan.FREE ? (
            <StoryLimitedWidgets
              appId={appId}
              borderRadius={hiddenBorderRadius}
              groupId={groupId}
              interactiveWidgetIds={interactiveWidgetIds}
              isEditorMode
              story={story}
              type={type}
            />
          ) : (
            isHidden && <StoryHiddenMessage borderRadius={hiddenBorderRadius} />
          )}
        </div>

        <div
          className={innerClassName ?? ''}
          style={{
            width: cardSize.width,
            height: cardSize.height,
            borderRadius:
              isOnboarding && currentSizePreset === SizePresetKeys.IphoneSmall
                ? 0
                : innerBorderRadius,
            top: cardTop
          }}
        >
          <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
            <StoryEditorInner
              bottomBarHeight={INIT_BACKGROUND_ELEMENT_STYLES.bottomBarHeight}
              editorRef={storyEditorRef}
              isAltPressed={isAltPressed}
              isHidden={isHidden}
              isLayerMoving={isLayerMoving}
              isShiftPressed={isShiftPressed}
              presetHeight={presetHeight}
              presetWidth={presetWidth}
              scale={scale}
              story={story}
              topBarHeight={INIT_BACKGROUND_ELEMENT_STYLES.topBarHeight}
              onBoundsChange={!isOnboarding ? handleBoundsChange : undefined}
              onLayerMoving={setIsLayerMoving}
            />
          </ErrorBoundary>
        </div>

        <StoryEditorSafeZones
          backgroundSize={backgroundSize}
          backgroundTop={!isOnboarding ? cardTop : backgroundTop}
          borderRadius={isReadOnly ? PREVIEW_BORDER_RADIUS : currentBackgroundBorderRadius}
          bottomBarHeight={bottomBarHeight}
          cardHeight={cardSize.height}
          cardTop={cardTop}
          isCentered
          isFilled={story?.background.isFilled && !isOnboarding}
          isOnboarding={isOnboarding}
          isSafeZones={!isOnboarding && !isReadOnly}
          showBounds={showBounds}
          showTopbar={currentSizePreset === SizePresetKeys.IphoneLarge}
          topBarHeight={topBarHeight}
        />

        <img
          alt=""
          className={b('mockup')}
          src={
            currentSizePreset === SizePresetKeys.IphoneLarge ? largeIphoneMockup : smallIphoneMockup
          }
        />
      </div>

      {!isAltPressed &&
        selectedWidgetMode !== SelectedWidgetMode.EDIT &&
        !isHidden &&
        !(
          (groupType === GroupsType.GROUP || groupType === GroupsType.ONBOARDING) &&
          !isInteractiveWidgetsAvailable &&
          interactiveWidgetIds.length > 0 &&
          subsription.plan !== AppPlan.FREE
        ) &&
        !isLayerMoving &&
        !isReadOnly &&
        !isPickerOpen &&
        storyEditorRef.current && (
          <StoryEditorSelect
            container={storyEditorRef.current}
            scale={scale}
            selectable=".StoryObjectComponent"
            selectedStory={story}
            onChange={handleSelectChange}
          />
        )}
    </>
  );
};
