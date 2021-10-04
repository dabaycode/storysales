import React from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { ColorPicker, ColorPickerChangeParamsType } from '@modules';
import { Icon } from '@components';
import { fetchRemoveStory, storiesSlice } from '../../storiesSlice';
import './StoryTools.scss';

const b = block('StoryTools');

const StoryTools: React.FunctionComponent = () => {
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();
  const dispatch = useAppDispatch();
  const selectedStoryId = useSelector((store: RootState) => store.stories.editor.selectedStory);
  const story = useSelector((store: RootState) => store.stories.stories[selectedStoryId]);

  const handleChangeBackground = ({ value }: ColorPickerChangeParamsType): void => {
    dispatch(storiesSlice.actions.setBackground({ id: selectedStoryId, background: value }));
  };

  const handleRemoveStory = () => {
    dispatch(fetchRemoveStory({ appId, groupId, storyId: selectedStoryId }));
  };

  return (
    <div className={b()}>
      <div className={b('col')}>
        <button className={b('btn', { 'margin-right': true })}>
          <span className={b('btn-text')}>1</span>
          <Icon className={b('btn-chevron').toString()} name="chevron-down" variant="editor" />
        </button>
        <ColorPicker
          buttonClassName={b('btn').toString()}
          fieldName="background"
          light
          value={story.background}
          onChange={handleChangeBackground}
        />
      </div>
      <div className={b('col')}>
        <button className={b('btn', { 'margin-right': true })}>
          <Icon className={b('btn-icon').toString()} name="copy" />
          <span className={b('btn-text')}>Copy</span>
        </button>
        <button className={b('btn')} onClick={handleRemoveStory}>
          <Icon className={b('btn-icon', { single: true }).toString()} name="delete" />
        </button>
      </div>
    </div>
  );
};

export default StoryTools;
