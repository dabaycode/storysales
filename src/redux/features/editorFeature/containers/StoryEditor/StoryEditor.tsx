import React, { FunctionComponent } from 'react';
import block from 'bem-cn';
import './StoryEditor.scss';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../store';
import StoryObjectComponent from '../StoryObjectComponent/StoryObjectComponent';

const b = block('StoryEditor');

interface Props {}

const StoryEditor: FunctionComponent<Props> = (props) => {
  const store = useSelector((state: RootState) => state.editor);

  return (
    <div className={b()}>
      {store.objects.map((object) => (
        <StoryObjectComponent
          id={object.id}
          isSelected={store.selectedObject === object.id}
          key={object.id}
          position={object.position}
          rotate={object.rotate}
          size={object.size}
        />
      ))}
    </div>
  );
};

export default StoryEditor;
