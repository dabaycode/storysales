import React from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { BackgroundType, StoryContent, WidgetObjectType } from '@storysdk/react-components';
import { RootState, useAppDispatch } from '@store';
import { storiesSlice } from '../../storiesSlice';
import AddStory from '../AddStory/AddStory';
import StoryTools from '../StoryTools/StoryTools';
import StoryEditor from '../StoryEditor/StoryEditor';
import StoryPreview from '../StoryPreview/StoryPreview';
import WidgetSettingsFactory from '../WidgetSettingsFactory/WidgetSettingsFactory';
import './EditorStories.scss';
import { useFetchStories } from '../../hooks';

const b = block('EditorStories');

export const EditorStories: React.FC = () => {
  useFetchStories();
  const dispatch = useAppDispatch();
  const stories = useSelector((store: RootState) => store.stories.stories);
  const state = useSelector((store: RootState) => store.stories);
  const selectedStory = useSelector((store: RootState) => store.stories.editor.selectedStory);

  const handleToggleStory = (id: string) => () => {
    dispatch(storiesSlice.actions.selectStory(id));
  };

  if (!stories && state.status === 'pending') {
    return (
      <section className={b()}>
        <ul className={b('stories-carousel')}>
          <li className={b('carousel-item')}>
            <div className={b('card', { skeleton: true })} />
          </li>
          <li className={b('carousel-item')}>
            <div className={b('card', { skeleton: true })} />
          </li>
          <li className={b('carousel-item')}>
            <div className={b('card', { skeleton: true })} />
          </li>
          <li className={b('carousel-item')}>
            <div className={b('card', { skeleton: true })} />
          </li>
        </ul>
      </section>
    );
  }

  return (
    <section className={b()}>
      <ul className={b('stories-carousel', { pending: stories && state.status === 'pending' })}>
        {Object.values(stories).map((story) => (
          <li className={b('carousel-item')} key={story.id}>
            {story.id === selectedStory ? (
              <>
                <div className={b('card')}>
                  <StoryEditor />
                </div>
                <div className={b('toolbar-wrapper')}>
                  <StoryTools />
                </div>
                <div className={b('widget-popup-wrapper')}>
                  <WidgetSettingsFactory />
                </div>
              </>
            ) : (
              <button className={b('card')} onClick={handleToggleStory(story.id)}>
                <StoryPreview story={story} />
              </button>
            )}
          </li>
        ))}
        <li className={b('carousel-item')}>
          <div className={b('card')}>
            <AddStory />
          </div>
        </li>
      </ul>
    </section>
  );
};

export default EditorStories;
