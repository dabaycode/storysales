import React, { memo, useRef } from 'react';
import block from 'bem-cn';
import { ErrorBoundary } from 'react-error-boundary';
import { StoryHiddenMessage, StoryRenderingFallback } from '@features/stories/components';
import { Story, StoryEditorPreviewInner, StorySize } from '@features';
import { StoryEditorBackground, StorySizeToogle } from '../StoryEditor/_components';
import '../StoryEditor/StoryEditor.scss';

interface StoryEditorProps {
  cardWeight: number;
  cardHeight: number;
  story: Story;
  scale: number;
  backgroundSize: {
    width: number;
    height: number;
  };
  cardTop: number;
  innerClassName?: string;
  backgroundTop: number;
  isHidden: boolean;
  storiesSize: StorySize;
  isOnboarding?: boolean;
  isNoSelectable?: boolean;
  onStoriesSizeChange: (size: StorySize) => void;
  onToggleStory?: () => void;
}

const PREVIEW_BORDER_RADIUS = 8;

const b = block('StoryEditor');

export const StoryEditorPreview: React.FC<StoryEditorProps> = memo(
  ({
    cardWeight,
    cardHeight,
    cardTop,
    story,
    isHidden,
    scale,
    backgroundSize,
    innerClassName,
    storiesSize,
    backgroundTop,
    isOnboarding,
    isNoSelectable,
    onToggleStory,
    onStoriesSizeChange
  }) => {
    const storyEditorRef = useRef<HTMLDivElement>(null);

    const getProtectorTop = () => {
      if (isOnboarding || (!isOnboarding && !story.background.isFilled)) {
        return cardTop;
      }

      if (!isOnboarding) {
        return backgroundTop;
      }

      return 0;
    };

    return (
      <div
        className={b()}
        style={{
          width: cardWeight,
          height: !isOnboarding && story.background.isFilled ? backgroundSize.height : 'auto',
          cursor: !isNoSelectable ? 'pointer' : undefined
        }}
        onClick={!isNoSelectable ? onToggleStory : undefined}
      >
        {isOnboarding && <StorySizeToogle size={storiesSize} onChange={onStoriesSizeChange} />}

        <StoryEditorBackground
          backgroundSize={backgroundSize}
          backgroundTop={backgroundTop}
          borderRadius={PREVIEW_BORDER_RADIUS}
          cardHeight={cardHeight}
          cardTop={cardTop}
          cardWeight={cardWeight}
          isCentered={false}
          isFilled={story.background.isFilled && !isOnboarding}
          isSafeZones={false}
          selectedStory={story}
          showBounds={{ top: false, bottom: false }}
        />

        <div
          className={b('protector')}
          style={{
            top: getProtectorTop()
          }}
        >
          {isHidden && <StoryHiddenMessage borderRadius={PREVIEW_BORDER_RADIUS} selected={false} />}
        </div>

        <div
          className={innerClassName ?? ''}
          style={{
            width: cardWeight,
            height: cardHeight,
            top: cardTop
          }}
        >
          <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
            <StoryEditorPreviewInner
              editorRef={storyEditorRef}
              scale={scale}
              widgets={story.widgets}
            />
          </ErrorBoundary>
        </div>
      </div>
    );
  }
);
