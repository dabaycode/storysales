import React, { FunctionComponent, useEffect, useState } from 'react';
import block from 'bem-cn';
import './StoryEditor.scss';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { renderBackgroundStyles } from '@modules/EditorModule/utils';
import { WidgetPositionLimits } from '@features/stories/consts';
import { StoryVideoBackground } from '@features/stories/components';
import { useCardScale } from '@hooks';
import StoryObjectComponent from '../WidgetFactory/WidgetFactory';
import { storiesSlice } from '../../storiesSlice';

const b = block('StoryEditor');

interface Props {}

const StoryEditor: FunctionComponent<Props> = () => {
  const story = useSelector(
    ({ stories }: RootState) => stories.stories[stories.editor.selectedStory]
  );
  const selectedWidget = useSelector(({ stories }: RootState) => stories.editor.selectedWidget);
  const dispatch = useAppDispatch();
  const [isVideoLoading, setVideoLoading] = useState(false);

  const scale = useCardScale();

  const handleDiscardSelect = () => {
    dispatch(storiesSlice.actions.selectStoryWidget(null));
  };

  useEffect(() => {
    if (story.background.type === 'video') {
      setVideoLoading(true);
    }
  }, [story.background.type]);

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events,jsx-a11y/no-static-element-interactions
    <div
      className={b()}
      style={{
        background: renderBackgroundStyles(story.background),
        transform: `scale(${scale})`
      }}
      onClick={handleDiscardSelect}
    >
      {story.widgets.map((widget, index) => (
        <StoryObjectComponent
          content={widget.content}
          id={widget.id}
          isSelected={widget.id === selectedWidget}
          key={widget.id}
          position={widget.position}
          positionLimits={WidgetPositionLimits[widget.content.type]}
          zIndex={index + 3}
        />
      ))}

      {/* <KeyboardEventHandler handleKeys={['delete', 'backspace']} onKeyEvent={handleRemoveObject} /> */}

      {story.background.type === 'video' && (
        <StoryVideoBackground
          autoplay
          isLoading={isVideoLoading}
          src={story.background.value}
          onLoadEnd={() => {
            setVideoLoading(false);
          }}
        />
      )}
    </div>
  );
};

export default StoryEditor;
