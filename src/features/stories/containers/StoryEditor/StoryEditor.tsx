import React, { useRef, useState } from 'react';
import block from 'bem-cn';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { ErrorBoundary } from 'react-error-boundary';
import { StoryHiddenMessage, StoryRenderingFallback } from '@features/stories/components';
import { CARD_WIDTH_INIT, getReducedValue, storiesSlice } from '@features';
import { useCardSize } from '@hooks';
import StoryEditorInner from '../StoryEditorInner/StoryEditorInner';
import './StoryEditor.scss';
import { StoryEditorBackground, StoryEditorSelect } from './_components';

export type BondsType = {
  top: boolean;
  bottom: boolean;
};

interface StoryEditorProps {
  cardWeight: number;
  cardHeight: number;
  cardTop: number;
  innerClassName?: string;
  isAltPressed: boolean;
  isShiftPressed: boolean;
  isHidden: boolean;
}

const EDITOR_RATIO_INDEX = 0.38;

const b = block('StoryEditor');

export const StoryEditor: React.FC<StoryEditorProps> = ({
  cardWeight,
  cardHeight,
  cardTop,
  isHidden,
  isAltPressed,
  innerClassName,
  isShiftPressed
}) => {
  const selectedStoryId =
    useSelector(({ stories }: RootState) => stories.editor.selectedStoryId) ?? '';
  const selectedStory = useSelector(({ stories }: RootState) => stories.stories[selectedStoryId]);

  const editorSize = useCardSize(EDITOR_RATIO_INDEX);
  const storyEditorRef = useRef<HTMLDivElement>(null);

  const dispatch = useAppDispatch();
  const [isLayerMoving, setIsLayerMoving] = useState(false);

  const handleSelectChange = (ids: string[]) => {
    dispatch(storiesSlice.actions.setSelectedStoryWidgetIds(ids));
  };

  const hiddenBorderRadius = getReducedValue(65 * cardWeight, CARD_WIDTH_INIT);

  const [showBounds, setShowBounds] = useState<BondsType>({ top: false, bottom: false });

  return (
    <>
      <div
        className={b()}
        style={{
          width: editorSize.width
        }}
      >
        <StoryEditorBackground
          cardHeight={cardHeight}
          cardTop={cardTop}
          cardWeight={cardWeight}
          selectedStory={selectedStory}
          showBounds={showBounds}
        />
        <div className={b('protector')}>
          {isHidden && <StoryHiddenMessage borderRadius={hiddenBorderRadius} selected />}
        </div>
        <img alt="" className={b('mockup')} src="/images/iphone-mockup.png" />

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
              isLayerMoving={isLayerMoving}
              isShiftPressed={isShiftPressed}
              story={selectedStory}
              onBoundsChange={setShowBounds}
              onLayerMoving={setIsLayerMoving}
            />
          </ErrorBoundary>
        </div>
      </div>

      {!isAltPressed && !isHidden && !isLayerMoving && storyEditorRef.current && (
        <StoryEditorSelect
          container={storyEditorRef.current}
          selectable=".storyObjectComponent"
          selectedStory={selectedStory}
          onChange={handleSelectChange}
        />
      )}
    </>
  );
};
