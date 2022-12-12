import React, { useEffect, useRef, useState } from 'react';
import block from 'bem-cn';
import { RootState, useAppDispatch } from '@store';
import { useSelector } from 'react-redux';
import { ErrorBoundary } from 'react-error-boundary';
import { renderBackgroundStyles } from '@modules/EditorModule/utils';
import {
  StoryHiddenMessage,
  StoryRenderingFallback,
  StoryVideoBackground
} from '@features/stories/components';
import { CARD_WIDTH_INIT, getReducedValue, storiesSlice } from '@features';
import { useCardSize } from '@hooks';
import StoryEditorInner from '../StoryEditorInner/StoryEditorInner';
import './StoryEditor.scss';
import { StoryEditorSelect } from './_components';

interface StoryEditorProps {
  cardWeight: number;
  cardHeight: number;
  cardTop: number;
  innerClassName?: string;
  isAltPressed: boolean;
  isShiftPressed: boolean;
  isHidden: boolean;
}

const EDITOR_TOP_INIT = 19;
const EDITOR_RATIO_INDEX = 0.38;
const BACKGROUND_BORDER_RADIUS = 20;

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
  const [isVideoLoading, setVideoLoading] = useState(false);

  useEffect(() => {
    if (selectedStory.background.type === 'video') {
      setVideoLoading(true);
    }
  }, [selectedStory.background.type]);

  const isBackroundFilled = selectedStory.background.isFilled;

  const editorSize = useCardSize(EDITOR_RATIO_INDEX);
  const backgroundSize = useCardSize(undefined, 0.727);
  const backgroundTop = getReducedValue(EDITOR_TOP_INIT * backgroundSize.width, CARD_WIDTH_INIT);

  const storyEditorRef = useRef<HTMLDivElement>(null);

  const dispatch = useAppDispatch();
  const [isLayerMoving, setIsLayerMoving] = useState(false);

  const handleSelectChange = (ids: string[]) => {
    dispatch(storiesSlice.actions.setSelectedStoryWidgetIds(ids));
  };

  return (
    <>
      <div
        className={b()}
        style={{
          width: editorSize.width
        }}
      >
        <div className={b('backgroundContainer')}>
          <div
            className={b('background')}
            style={{
              background: renderBackgroundStyles(selectedStory.background),
              width: isBackroundFilled ? backgroundSize.width : cardWeight,
              height: isBackroundFilled ? backgroundSize.height : cardHeight,
              top: isBackroundFilled ? backgroundTop : cardTop,
              borderRadius: isBackroundFilled ? BACKGROUND_BORDER_RADIUS : 0
            }}
          >
            {selectedStory.background.type === 'video' && (
              <StoryVideoBackground
                autoplay
                isLoading={isVideoLoading}
                src={selectedStory.background.value}
                onLoadEnd={() => {
                  setVideoLoading(false);
                }}
              />
            )}
          </div>
        </div>

        <div className={b('protector')} />
        <img className={b('mockup')} src="/images/iphone-mockup.png" />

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
              isLayerMoving={isLayerMoving}
              isShiftPressed={isShiftPressed}
              story={selectedStory}
              onLayerMoving={setIsLayerMoving}
            />
          </ErrorBoundary>
          {isHidden && <StoryHiddenMessage selected />}
        </div>
      </div>

      {!isAltPressed && !isLayerMoving && storyEditorRef.current && (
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
