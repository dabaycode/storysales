import { StoryPreview, Story, STORY_WIDTH } from '@features';
import ScrollContainer from 'react-indiana-drag-scroll';
import React from 'react';
import block from 'bem-cn';
import { Icon } from '@components';

import './SettingsStoriesPreview.scss';

const b = block('SettingsStoriesPreview');

interface SettingsStoriesPreviewProps {
  stories: Story[];
  onClick(storyId: string): void;
  onCreateStory(): void;
}

const CARD_WIDTH = 44;

export const SettingsStoriesPreview: React.FC<SettingsStoriesPreviewProps> = ({
  stories,
  onClick,
  onCreateStory
}) => {
  const scaleIndex = CARD_WIDTH / STORY_WIDTH;

  return (
    <div className={b('stories')}>
      <ScrollContainer className={b('storiesContainer').toString()}>
        {stories.map((story) => (
          <div className={b('card')} key={`preview-${story.id}`} onClick={() => onClick(story.id)}>
            <StoryPreview className={b('story')} scaleIndex={scaleIndex} story={story} />
          </div>
        ))}

        {stories.length === 0 && (
          <div className={b('card', { add: true })} onClick={onCreateStory}>
            <div className={b('circle')}>
              <Icon className={b('plus-icon').toString()} name="add" variant="editor" />
            </div>
          </div>
        )}
      </ScrollContainer>
    </div>
  );
};
