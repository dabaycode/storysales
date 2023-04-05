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
  storiesSlice,
  Story,
  StorySize
} from '@features';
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
const INIT_BORDER_RADIUS = 65;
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
  isNoSelectable,
  onToggleStory,
  onStoriesSizeChange
}) => {
  const storyEditorRef = useRef<HTMLDivElement>(null);

  const dispatch = useAppDispatch();
  const [isLayerMoving, setIsLayerMoving] = useState(false);

  const handleSelectChange = (ids: string[]) => {
    dispatch(storiesSlice.actions.setSelectedStoryWidgetIds(ids));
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
      (groupType === GroupsType.ONBOARDING ||
        (groupType === GroupsType.GROUP && !story.background.isFilled))
    ) {
      return cardTop;
    }

    if (isReadOnly && !isSelected && groupType === GroupsType.GROUP) {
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
            isReadOnly && !isSelected && groupType === GroupsType.GROUP && story.background.isFilled
              ? backgroundSize.height
              : 'auto',
          cursor: isReadOnly && !isNoSelectable ? 'pointer' : undefined
        }}
        onClick={isReadOnly && !isNoSelectable ? onToggleStory : undefined}
      >
        {!isReadOnly && <StorySizeToogle size={storiesSize} onChange={onStoriesSizeChange} />}

        <StoryEditorBackground
          borderRadius={isReadOnly ? PREVIEW_BORDER_RADIUS : undefined}
          cardHeight={cardHeight}
          cardTop={cardTop}
          cardWeight={cardWeight}
          isCentered={!isReadOnly || isSelected}
          isFilled={story.background.isFilled && groupType === GroupsType.GROUP}
          isSafeZones={groupType === GroupsType.GROUP && !isReadOnly}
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
            <StoryEditorInner
              editorRef={storyEditorRef}
              isAltPressed={isAltPressed}
              isHidden={isHidden}
              isLarge={storiesSize === StorySize.LARGE && groupType === GroupsType.ONBOARDING}
              isLayerMoving={isLayerMoving}
              isReadOnly={isReadOnly}
              isShiftPressed={isShiftPressed}
              isShouldShowBorder={groupType === GroupsType.GROUP}
              story={story}
              onBoundsChange={groupType === GroupsType.GROUP ? setShowBounds : undefined}
              onLayerMoving={setIsLayerMoving}
            />
          </ErrorBoundary>
        </div>
      </div>

      {!isAltPressed && !isHidden && !isLayerMoving && !isReadOnly && storyEditorRef.current && (
        <StoryEditorSelect
          container={storyEditorRef.current}
          isLarge={storiesSize === StorySize.LARGE && groupType === GroupsType.ONBOARDING}
          selectable=".StoryObjectComponent"
          selectedStory={story}
          onChange={handleSelectChange}
        />
      )}
    </>
  );
};
