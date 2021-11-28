import React, { FunctionComponent } from 'react';
import block from 'bem-cn';
import './StoryEditor.scss';
import { useSelector } from 'react-redux';
import KeyboardEventHandler from 'react-keyboard-event-handler';
import { RootState, useAppDispatch } from '@store';
import { renderBackgroundStyles } from '@modules/EditorModule/utils';
import { WidgetPositionLimits } from '@features/stories/consts';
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

  const handleRemoveObject = () => {
    dispatch(storiesSlice.actions.removeStoryWidget());
  };

  const handleDiscardSelect = () => {
    dispatch(storiesSlice.actions.selectStoryWidget(null));
  };

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events,jsx-a11y/no-static-element-interactions
    <div
      className={b()}
      style={{ background: renderBackgroundStyles(story.background) }}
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
          zIndex={index}
        />
      ))}
      <KeyboardEventHandler handleKeys={['delete', 'backspace']} onKeyEvent={handleRemoveObject} />
    </div>
  );
};

export default StoryEditor;
