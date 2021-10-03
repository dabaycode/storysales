import React from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { useAppDispatch } from '@store';
import { Icon } from '@components';
import { fetchCreateStory } from '../../storiesSlice';
import './AddStory.scss';

const b = block('AddStory');

const AddStory: React.FC = (props) => {
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();
  const dispatch = useAppDispatch();

  const handleCreateStory = () => {
    dispatch(fetchCreateStory({ appId, groupId }));
  };

  return (
    <button className={b()} onClick={handleCreateStory}>
      <div className={b('circle')}>
        <Icon className={b('plus-icon').toString()} name="add" variant="editor" />
      </div>
    </button>
  );
};

export default AddStory;
