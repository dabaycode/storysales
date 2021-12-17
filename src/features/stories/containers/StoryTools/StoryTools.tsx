import React, { useState, useEffect } from 'react';
import block from 'bem-cn';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { ColorPicker, ColorPickerChangeParamsType, SettingsBox } from '@modules';
import {
  fetchCreateStory,
  fetchRemoveStory,
  storiesSlice,
  fetchSaveStories,
  fetchUpdateStoryBackground
} from '@features/stories/storiesSlice';
import { nanoid } from 'nanoid';
import { Story, BackgroundBlob } from '@features/stories/types';
import { informSlice } from '@features/inform';
import { Icon } from '@components';
import './StoryTools.scss';
import { SettingsButton } from '../../editorSettings/components/SettingsButton/SettingsButton';
import { SettingsSelect } from '../../editorSettings/components/SettingsSelect/SettingsSelect';
import { ControlGroup } from '../../editorSettings/components/ControlGroup/ControlGroup';
import { SettingsInput } from '../../editorSettings/components/SettingsInput/SettingsInput';

const StoryTools: React.FunctionComponent = () => {
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();
  const dispatch = useAppDispatch();
  const stories = useSelector((store: RootState) => store.stories.stories);
  const selectedStoryId = useSelector((store: RootState) => store.stories.editor.selectedStory);
  const story = useSelector((store: RootState) => store.stories.stories[selectedStoryId]);

  const positionsValues = Object.values(stories).map(({ id }: Story, index) => ({
    value: index + 1,
    title: `#${index + 1}`
  }));

  const onUploadProgress = (value: number, modalProgressId?: string) => {
    if (modalProgressId) {
      dispatch(
        informSlice.actions.updateMessage({
          id: modalProgressId,
          progress: value
        })
      );

      if (value === 100) {
        dispatch(informSlice.actions.removeMessage(modalProgressId));

        dispatch(
          informSlice.actions.addMessage({
            type: 'success',
            // @ts-ignore
            text: `The file has been uploaded.`
          })
        );
      }
    }
  };

  const handleChangeBackground = (background: BackgroundBlob): void => {
    const newModalId = nanoid(6);

    dispatch(
      informSlice.actions.addMessage({
        id: newModalId,
        type: 'progress',
        // @ts-ignore
        text: background.value.name
      })
    );

    dispatch(
      fetchUpdateStoryBackground({
        storyId: selectedStoryId,
        background,
        onUploadProgress,
        modalProgressId: newModalId
      })
    );
  };

  const handleRemoveStory = () => {
    dispatch(fetchRemoveStory({ appId, groupId, storyId: selectedStoryId })).then(() => {
      let i = 0;

      const newStories = Object.values(stories)
        .filter((item) => item.id !== selectedStoryId)
        .sort((storyA, storyB) => (storyA.position < storyB.position ? -1 : 1))
        .map((item) => {
          i += 1;

          return {
            ...item,
            position: i
          };
        });

      dispatch(storiesSlice.actions.updateStories(newStories));
      if (newStories[newStories.length - 1]) {
        dispatch(storiesSlice.actions.selectStory(newStories[newStories.length - 1].id));
      } else {
        dispatch(storiesSlice.actions.selectStory(''));
      }
      dispatch(fetchSaveStories({ appId, groupId, stories: newStories }));
    });
  };

  const handleChangePosition = (position: number) => {
    dispatch(storiesSlice.actions.setPosition(position));
  };

  // TODO: Дописать проверку на дубликат позиции
  const handleCopyStory = () => {
    dispatch(
      fetchCreateStory({
        appId,
        groupId,
        story: {
          ...stories[selectedStoryId],
          position: positionsValues[positionsValues.length - 1].value + 1
        }
      })
    );
  };

  return (
    <SettingsBox>
      <SettingsBox.Group title="Story size">
        <ControlGroup lock>
          <SettingsInput disabled postfix="px" prefix="W" type="number" value={390} />
          <SettingsInput disabled postfix="px" prefix="H" type="number" value={694} />
        </ControlGroup>
      </SettingsBox.Group>
      <SettingsBox.Group title="Story position">
        <SettingsSelect
          options={positionsValues}
          value={story.position}
          onChange={handleChangePosition}
        />
      </SettingsBox.Group>
      <SettingsBox.Group title="Background">
        <ColorPicker value={story.background} withVideo onChange={handleChangeBackground} />
      </SettingsBox.Group>
      <SettingsBox.Group title="Story settings">
        <SettingsBox.Field>
          <SettingsButton icon={<Icon name="copy" />} onClick={handleCopyStory}>
            Duplicate
          </SettingsButton>
        </SettingsBox.Field>
        <SettingsBox.Field>
          <SettingsButton icon={<Icon name="delete" />} onClick={handleRemoveStory}>
            Delete
          </SettingsButton>
        </SettingsBox.Field>
      </SettingsBox.Group>
    </SettingsBox>
  );
};

export default StoryTools;
