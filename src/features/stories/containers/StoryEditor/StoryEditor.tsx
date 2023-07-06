import React, { useRef, useState } from 'react';
import block from 'bem-cn';
import { useAppDispatch } from '@store';
import { ErrorBoundary } from 'react-error-boundary';
import { StoryHiddenMessage, StoryRenderingFallback } from '@features/stories/components';
import {
  BACKGROUND_HEIGHT_SIZE_INDEX,
  CARD_WIDTH_INIT,
  getReducedValue,
  GroupsType,
  Story,
  StoryEditorPreview,
  StorySize,
  Templates
} from '@features';
import { useParams } from 'react-router-dom';
import { useCurrentStoriesSlice } from '@features/stories/hooks';
import { WidgetObjectType } from '@storysdk/react';
import { useCardSize } from '@hooks';
import StoryEditorInner from '../StoryEditorInner/StoryEditorInner';
import { StoryEditorBackground, StoryEditorSelect, StorySizeToogle } from './_components';
import './StoryEditor.scss';

export type BondsType = {
  top: boolean;
  bottom: boolean;
};

interface StoryEditorProps {
  cardWeight: number;
  cardHeight: number;
  story: Story;
  cardTop: number;
  innerClassName?: string;
  isAltPressed: boolean;
  isShiftPressed: boolean;
  isHidden: boolean;
  storiesSize: StorySize;
  groupType: GroupsType;
  templateCategory?: Templates.Category;
  isSelected?: boolean;
  isReadOnly?: boolean;
  isNoSelectable?: boolean;
  editorSize: {
    width: number;
    height: number;
  };
  onStoriesSizeChange: (size: StorySize) => void;
  onToggleStory?: () => void;
}

const PREVIEW_BORDER_RADIUS = 8;
const INIT_BORDER_RADIUS = 60;
const INIT_BACKGROUND_TOP = 20;

const b = block('StoryEditor');

export const StoryEditor: React.FC<StoryEditorProps> = ({
  cardWeight,
  cardHeight,
  cardTop,
  story,
  isHidden,
  isAltPressed,
  innerClassName,
  isShiftPressed,
  storiesSize,
  groupType,
  isSelected,
  editorSize,
  isReadOnly,
  templateCategory,
  isNoSelectable,
  onToggleStory,
  onStoriesSizeChange
}) => {
  const storyEditorRef = useRef<HTMLDivElement>(null);

  const { type } = useParams<{
    type: GroupsType;
  }>();
  const currentStoriesSlice = useCurrentStoriesSlice(type);

  const isOnboarding =
    groupType === GroupsType.ONBOARDING || templateCategory === Templates.Category.ONBOARDING;

  const dispatch = useAppDispatch();
  const [isLayerMoving, setIsLayerMoving] = useState(false);

  const handleSelectChange = (ids: string[]) => {
    dispatch(currentStoriesSlice.actions.setSelectedStoryWidgetIds(ids));
  };

  const hiddenBorderRadius = getReducedValue(INIT_BORDER_RADIUS * cardWeight, CARD_WIDTH_INIT);
  const backgroundSize = useCardSize(undefined, BACKGROUND_HEIGHT_SIZE_INDEX, true);
  const backgroundTop = getReducedValue(
    INIT_BACKGROUND_TOP * backgroundSize.width,
    CARD_WIDTH_INIT
  );

  const [showBounds, setShowBounds] = useState<BondsType>({ top: false, bottom: false });

  const getProtectorTop = () => {
    if (
      isReadOnly &&
      !isSelected &&
      (isOnboarding || (!isOnboarding && !story.background.isFilled))
    ) {
      return cardTop;
    }

    if (isReadOnly && !isSelected && !isOnboarding) {
      return backgroundTop;
    }

    return 0;
  };

  return (
    <>
      <div
        className={b()}
        style={{
          width: isReadOnly && !isSelected ? cardWeight : editorSize.width,
          height:
            isReadOnly && !isSelected && !isOnboarding && story.background.isFilled
              ? backgroundSize.height
              : 'auto',
          cursor: isReadOnly && !isNoSelectable ? 'pointer' : undefined
        }}
        onClick={isReadOnly && !isNoSelectable ? onToggleStory : undefined}
      >
        {!isReadOnly && isOnboarding && (
          <StorySizeToogle size={storiesSize} onChange={onStoriesSizeChange} />
        )}

        <StoryEditorBackground
          borderRadius={isReadOnly ? PREVIEW_BORDER_RADIUS : undefined}
          cardHeight={cardHeight}
          cardTop={cardTop}
          cardWeight={cardWeight}
          isCentered={!isReadOnly || isSelected}
          isFilled={story.background.isFilled && !isOnboarding}
          isSafeZones={!isOnboarding && !isReadOnly}
          selectedStory={story}
          showBounds={showBounds}
        />

        <div
          className={b('protector')}
          style={{
            top: getProtectorTop()
          }}
        >
          {isHidden && (
            <StoryHiddenMessage
              borderRadius={isReadOnly && !isSelected ? PREVIEW_BORDER_RADIUS : hiddenBorderRadius}
              selected={!isReadOnly || isSelected}
            />
          )}
        </div>

        {isSelected && (
          <img
            alt=""
            className={b('mockup')}
            src={
              storiesSize === StorySize.LARGE
                ? '/images/iphone-mockup-large.png'
                : '/images/iphone-mockup-small.svg'
            }
          />
        )}

        <div
          className={innerClassName ?? ''}
          style={{
            width: cardWeight,
            height: cardHeight,
            top: cardTop
          }}
        >
          <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
            {isSelected ? (
              <StoryEditorInner
                editorRef={storyEditorRef}
                isAltPressed={isAltPressed}
                isHidden={isHidden}
                isLarge={storiesSize === StorySize.LARGE && isOnboarding}
                isLayerMoving={isLayerMoving}
                isReadOnly={isReadOnly}
                isShiftPressed={isShiftPressed}
                isShouldShowBorder={!isOnboarding}
                story={story}
                onBoundsChange={!isOnboarding ? setShowBounds : undefined}
                onLayerMoving={setIsLayerMoving}
              />
            ) : (
              <StoryEditorPreview editorRef={storyEditorRef} widgets={story.widgets} />
            )}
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
