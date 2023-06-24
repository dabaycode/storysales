import React from 'react';
import {
  StoryRenderingFallback,
  StoryLayers,
  StoryPreview,
  STORY_WIDTH,
  StoriesTemplateBase
} from '@features';
import block from 'bem-cn';
import { ErrorBoundary } from 'react-error-boundary';
import SimpleBar from 'simplebar-react';
import { useTranslation } from 'react-i18next';
import { getActiveStoriesFlattenedArr } from '@utils';
import { HeaderButton } from '@components';
import { FreshButton } from '@components/_fresh';

import './EditorTemplateItems.scss';

const b = block('EditorTemplateItems');

interface EditorTemplateItemsProps {
  template: StoriesTemplateBase;
  stories: StoryLayers;
  onBack: () => void;
  onChooseStory: (layersGroupId: string) => void;
  onChooseAll: () => void;
}

export const EditorTemplateItems: React.FC<EditorTemplateItemsProps> = ({
  stories,
  template,
  onBack,
  onChooseStory,
  onChooseAll
}) => {
  const currentStories = getActiveStoriesFlattenedArr(stories);

  const cardWidth = 96;

  const { t } = useTranslation();

  return (
    <div className={b()}>
      <div className={b('headerTop')}>
        <HeaderButton
          color="transparent-white"
          icon="back-fresh"
          iconVariant="editor"
          onClick={onBack}
        >
          {t('editor.header.back')}
        </HeaderButton>

        <FreshButton color="dark" size="sm" text={t('editor.addAll')} onClick={onChooseAll} />
      </div>
      <SimpleBar className={b('content')}>
        <div className={b('headerBottom')}>
          <p className={b('title')}>{template.title}</p>
          <p className={b('description')}>{template.description}</p>
        </div>
        <div className={b('container')}>
          {currentStories.map((story) => (
            <div
              className={b('item')}
              key={`editor-story-${story.id}`}
              onClick={() => onChooseStory(story.layerData.layersGroupId)}
            >
              <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
                <StoryPreview scaleIndex={cardWidth / STORY_WIDTH} story={story} />
              </ErrorBoundary>
            </div>
          ))}
        </div>
      </SimpleBar>
    </div>
  );
};
