import React from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { ColorPicker, ColorPickerChangeParamsType } from '@modules';
import { Select } from '@custom';
import { Icon } from '@components';
import { fetchCreateStory, fetchRemoveStory, storiesSlice } from '../../storiesSlice';
import './StoryTools.scss';
import { Story } from '../../types';

const b = block('StoryTools');

const StoryTools: React.FunctionComponent = () => {
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();
  const dispatch = useAppDispatch();
  const stories = useSelector((store: RootState) => store.stories.stories);
  const selectedStoryId = useSelector((store: RootState) => store.stories.editor.selectedStory);
  const story = useSelector((store: RootState) => store.stories.stories[selectedStoryId]);
  const positionsValues = Object.values(stories).map(({ id }: Story, index) => ({
    id: `${index + 1}`,
    label: `${index + 1}`
  }));
  const selectedPosition = {
    id: `${story.position}`,
    label: `${story.position}`
  };

  const handleChangeBackground = ({ value }: ColorPickerChangeParamsType): void => {
    dispatch(storiesSlice.actions.setBackground({ id: selectedStoryId, background: value }));
  };

  const handleRemoveStory = () => {
    dispatch(fetchRemoveStory({ appId, groupId, storyId: selectedStoryId }));
  };

  const handleChangePosition = (params: any) => {
    dispatch(storiesSlice.actions.setPosition(parseInt(params.value.label as string, 10)));
  };

  const handleCopyStory = () => {
    dispatch(fetchCreateStory({ appId, groupId, story: stories[selectedStoryId] }));
  };

  return (
    <div className={b()}>
      <div className={b('col')}>
        <Select
          buttonClassName={b('btn', { positionBtn: true }).toString()}
          fieldName="position"
          options={positionsValues}
          selected={selectedPosition}
          withArrow
          onChange={handleChangePosition}
        />
        <ColorPicker
          buttonClassName={b('btn').toString()}
          fieldName="background"
          light
          value={story.background}
          onChange={handleChangeBackground}
        />
      </div>
      <div className={b('col')}>
        <button className={b('btn', { 'margin-right': true })} onClick={handleCopyStory}>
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
