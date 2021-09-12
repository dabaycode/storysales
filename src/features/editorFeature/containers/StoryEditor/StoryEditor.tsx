import React, { FunctionComponent } from 'react';
import block from 'bem-cn';
import './StoryEditor.scss';
import { useSelector } from 'react-redux';
import KeyboardEventHandler from 'react-keyboard-event-handler';
import { RootState, useAppDispatch } from '../../../../store';
import StoryObjectComponent from '../StoryObjectComponent/StoryObjectComponent';
import editorSlice from '../../editorSlice';
import { renderBackgroundStyles } from '../../../../modules/EditorModule/utils';

const b = block('StoryEditor');

interface Props {}

const StoryEditor: FunctionComponent<Props> = (props) => {
  const state = useSelector((store: RootState) => store.editor);
  const dispatch = useAppDispatch();

  const handleRemoveObject = () => {
    dispatch(editorSlice.actions.removeObject());
  };

  const handleDiscardSelect = () => {
    dispatch(editorSlice.actions.discardSelect());
  };

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events,jsx-a11y/no-static-element-interactions
    <div
      className={b()}
      style={{ background: renderBackgroundStyles(state.background) }}
      onClick={handleDiscardSelect}
    >
      {state.objects.map((object) => (
        <StoryObjectComponent
          content={object.content}
          id={object.id}
          isSelected={state.selectedObject === object.id}
          key={object.id}
          position={object.position}
        />
      ))}
      <KeyboardEventHandler handleKeys={['delete', 'backspace']} onKeyEvent={handleRemoveObject} />
    </div>
  );
};

export default StoryEditor;
