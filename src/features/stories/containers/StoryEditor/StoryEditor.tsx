import React, { useEffect, useRef, useState } from 'react';
import block from 'bem-cn';
import { ErrorBoundary } from 'react-error-boundary';
import { StoryHiddenMessage, StoryRenderingFallback } from '@features/stories/components';
import {
  CARD_WIDTH_INIT,
  checkWidgetChanged,
  getReducedValue,
  GroupsType,
  Story,
  StorySize,
  Templates
} from '@features';
import { StoryEditorAction, useStoryEditor, useStoryEditorDispatch } from '@modules';
import { useAppDispatch } from '@store';
import _ from 'lodash';
import { useCurrentStoriesSlice } from '@features/stories/hooks';
import { useParams } from 'react-router-dom';
import { WidgetsToImage } from '@features/stories/consts';
import { useDebounce } from '@hooks';
import largeIphoneMockup from '@images/iphone-mockup-large.png';
import smallIphoneMockup from '@images/iphone-mockup-small.svg';
import StoryEditorInner from '../StoryEditorInner/StoryEditorInner';
import { StoryEditorBackground, StoryEditorSelect, StorySizeToogle } from './_components';
import './StoryEditor.scss';

export type BondsType = {
  top: boolean;
  bottom: boolean;
};
interface StoryEditorProps {
  cardWidth: number;
  cardHeight: number;
  presetWidth?: number;
  presetHeight?: number;
  storyPreview?: Story;
  cardTop: number;
  innerClassName?: string;
  isAltPressed: boolean;
  isShiftPressed: boolean;
  isHidden: boolean;
  backgroundTop: number;
  scale: number;
  storiesSize: StorySize;
  groupType: GroupsType;
  templateCategory?: Templates.Category;
  isSelected?: boolean;
  isReadOnly?: boolean;
  isNoSelectable?: boolean;
  isChangeSizeDisabled?: boolean;
  backgroundSize: {
    width: number;
    height: number;
  };
  editorSize: {
    width: number;
    height: number;
  };
  onStoriesSizeChange: (size: StorySize) => void;
  onToggleStory?: () => void;
}

const PREVIEW_BORDER_RADIUS = 8;
const INIT_BORDER_RADIUS = 60;

const b = block('StoryEditor');

export const StoryEditor: React.FC<StoryEditorProps> = ({
  cardWidth,
  cardHeight,
  cardTop,
  isHidden,
  scale,
  backgroundTop,
  isAltPressed,
  innerClassName,
  isShiftPressed,
  storiesSize,
  groupType,
  isSelected,
  backgroundSize,
  editorSize,
  isReadOnly,
  templateCategory,
  storyPreview,
  isNoSelectable,
  presetWidth,
  presetHeight,
  isChangeSizeDisabled,
  onToggleStory,
  onStoriesSizeChange
}) => {
  const storyEditorRef = useRef<HTMLDivElement>(null);

  const { type } = useParams<{
    type: GroupsType;
  }>();
  const currentStoriesSlice = useCurrentStoriesSlice(type);

  const dispatch = useAppDispatch();

  const storyEditorState = useStoryEditor();
  const story = storyEditorState?.story ?? storyPreview;
  const storyStateChanged = useDebounce(storyEditorState?.story, 100);
  const storyEditorDispatch = useStoryEditorDispatch();
  const isOnboarding =
    groupType === GroupsType.ONBOARDING || templateCategory === Templates.Category.ONBOARDING;
  const [isLayerMoving, setIsLayerMoving] = useState(false);

  const handleSelectChange = (ids: string[]) => {
    storyEditorDispatch &&
      storyEditorDispatch({
        type: StoryEditorAction.SET_SELECTED_WIDGETS_IDS,
        payload: ids
      });
  };

  const hiddenBorderRadius = getReducedValue(INIT_BORDER_RADIUS * cardWidth, CARD_WIDTH_INIT);
  const [showBounds, setShowBounds] = useState<BondsType>({ top: false, bottom: false });

  const handleBoundsChange = (bounds: BondsType) => {
    if (bounds.top !== showBounds.top || bounds.bottom !== showBounds.bottom) {
      setShowBounds(bounds);
    }
  };

  useEffect(() => {
    storyEditorDispatch &&
      storyEditorDispatch({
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

          if (realWidth && realHeight) {
            updatedWidget = {
              ...updatedWidget,
              editorPosition: {
                ...updatedWidget.editorPosition,
                realWidth,
                realHeight
              }
            };
          }

          // @ts-ignore
          if (updatedWidget.stopSaveImage) {
            stopSaveImage = true;
            // @ts-ignore
            delete updatedWidget.stopSaveImage;
          }

          dispatch(
            currentStoriesSlice.actions.updateStoryWidget({
              widgetId: widget.id,
              widget: updatedWidget,
              needToSaveImage:
                WidgetsToImage.includes(widget.content.type) &&
                checkWidgetChanged(prevWidget, widget) &&
                !stopSaveImage
            })
          );
        } else if (!prevWidget) {
          let addedWidget = { ...widget };

          if (realWidth && realHeight) {
            addedWidget = {
              ...addedWidget,
              editorPosition: {
                ...addedWidget.editorPosition,
                realWidth,
                realHeight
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

  return (
    <>
      <div
        className={b()}
        style={{
          width: isReadOnly && !isSelected ? cardWidth : editorSize.width,
          height:
            isReadOnly && !isSelected && !isOnboarding && story?.background.isFilled
              ? backgroundSize.height
              : 'auto',
          cursor: isReadOnly && !isNoSelectable ? 'pointer' : undefined
        }}
        onClick={isReadOnly && !isNoSelectable ? onToggleStory : undefined}
      >
        {/* {!isReadOnly && isOnboarding && (
          <StorySizeToogle
            isDisabled={isChangeSizeDisabled}
            size={storiesSize}
            onChange={onStoriesSizeChange}
          />
        )} */}

        <StoryEditorBackground
          backgroundSize={backgroundSize}
          backgroundTop={backgroundTop}
          borderRadius={isReadOnly ? PREVIEW_BORDER_RADIUS : undefined}
          cardHeight={cardHeight}
          cardTop={cardTop}
          cardWeight={cardWidth}
          isCentered={!isReadOnly || isSelected}
          isFilled={story?.background.isFilled && !isOnboarding}
          isSafeZones={!isOnboarding && !isReadOnly}
          selectedStory={story}
          showBounds={showBounds}
        />

        <div
          className={b('protector')}
          style={{
            top: 0
          }}
        >
          {isHidden && (
            <StoryHiddenMessage
              borderRadius={isReadOnly && !isSelected ? PREVIEW_BORDER_RADIUS : hiddenBorderRadius}
              selected={!isReadOnly || isSelected}
            />
          )}
        </div>

        {/* {isSelected && (
          <img
            alt=""
            className={b('mockup')}
            src={storiesSize === StorySize.LARGE ? largeIphoneMockup : smallIphoneMockup}
          />
        )} */}

        <div
          className={innerClassName ?? ''}
          style={{
            width: cardWidth,
            height: cardHeight,
            top: cardTop
          }}
        >
          <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
            <StoryEditorInner
              cardHeight={presetHeight}
              cardWidth={presetWidth}
              editorRef={storyEditorRef}
              isAltPressed={isAltPressed}
              isHidden={isHidden}
              isLarge={storiesSize === StorySize.LARGE && isOnboarding}
              isLayerMoving={isLayerMoving}
              isShiftPressed={isShiftPressed}
              isShouldShowBorder={!isOnboarding}
              scale={scale}
              story={story}
              onBoundsChange={!isOnboarding ? handleBoundsChange : undefined}
              onLayerMoving={setIsLayerMoving}
            />
          </ErrorBoundary>
        </div>
      </div>

      {!isAltPressed && !isHidden && !isLayerMoving && !isReadOnly && storyEditorRef.current && (
        <StoryEditorSelect
          container={storyEditorRef.current}
          isLarge={storiesSize === StorySize.LARGE && isOnboarding}
          selectable=".StoryObjectComponent"
          selectedStory={story}
          onChange={handleSelectChange}
        />
      )}
    </>
  );
};
