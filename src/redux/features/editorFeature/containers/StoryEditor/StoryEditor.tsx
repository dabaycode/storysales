import React, { FunctionComponent } from 'react';
import block from 'bem-cn';
import './StoryEditor.scss';
import { useSelector } from 'react-redux';
import Moveable from 'react-moveable';
import { RootState } from '../../../../store';
import StoryObjectComponent from '../StoryObjectComponent/StoryObjectComponent';

const b = block('StoryEditor');

interface Props {}

const StoryEditor: FunctionComponent<Props> = (props) => {
  const state = useSelector((store: RootState) => store.editor);

  return (
    <div className={b()}>
      {state.objects.map((object) => (
        <StoryObjectComponent
          content={object.content}
          id={object.id}
          isSelected={state.selectedObject === object.id}
          key={object.id}
          position={object.position}
        />
      ))}
    </div>
  );
};

export default StoryEditor;
