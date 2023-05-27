import React, { useCallback } from 'react';
import block from 'bem-cn';
import './StoriesTemplateCard.scss';
import { STORY_WIDTH, StoriesTemplateBase, StoryPreview } from '@features';
import { useTranslation } from 'react-i18next';
import { Link, useHistory } from 'react-router-dom';
import { FreshButton } from '@components/_fresh';
import { IconPlay } from '@components';

const b = block('StoriesTemplateCard');

interface StoriesTemplateCardProps {
  template: StoriesTemplateBase;
  onSelectTemplate?: (templateId: string) => void;
}

const CARD_WIDTH = 96;

export const StoriesTemplateCard: React.FC<StoriesTemplateCardProps> = ({
  template,
  onSelectTemplate
}) => {
  const scaleIndex = CARD_WIDTH / STORY_WIDTH;
  const { t } = useTranslation();

  const history = useHistory();

  const onClick = useCallback(() => {
    if (onSelectTemplate) {
      onSelectTemplate(template.id);
    } else {
      history.push(`/dashboard/templates/${template.id}`);
    }
  }, [history, onSelectTemplate, template.id]);

  return (
    <div className={b()}>
      <div className={b('preview')}>
        {template.stories
          .sort((storyA, storyB) => storyA.position - storyB.position)
          .slice(0, 3)
          .map((story) => (
            <div className={b('previewItem')}>
              <StoryPreview scaleIndex={scaleIndex} story={story} />
            </div>
          ))}
      </div>

      <a className={b('title')} onClick={onClick}>
        {template.title}
      </a>
      <p className={b('desc')}>{template.description}</p>

      <div className={b('btnContainer')}>
        <FreshButton className={b('btn')} size="md" text={t('dashboard.templates.chooseAll')} />
        <FreshButton
          className={b('btn')}
          color="dark-grey"
          leftIcon={<IconPlay className={b('btnIcon').toString()} />}
          size="md"
          text={t('editor.header.preview')}
        />
      </div>
    </div>
  );
};
