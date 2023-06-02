import React, { useCallback, useState } from 'react';
import block from 'bem-cn';
import { STORY_WIDTH, StoriesTemplateBase, Story, StoryPreview } from '@features';
import { useTranslation } from 'react-i18next';
import { useHistory } from 'react-router-dom';
import { CustomGroupControl, GroupType } from '@storysdk/react';
import { FreshButton, FreshCheckbox } from '@components/_fresh';
import { IconPlay } from '@components';
import './StoriesTemplateCard.scss';

const b = block('StoriesTemplateCard');

interface StoriesTemplateCardProps {
  template: StoriesTemplateBase;
  isPreviewAvailable?: boolean;
  isChoosen?: boolean;
  onChooseTemplate?: (templateId: string, stories: Story[]) => void;
  onSelectTemplate?: (templateId: string) => void;
}

const CARD_WIDTH = 96;

export const StoriesTemplateCard: React.FC<StoriesTemplateCardProps> = ({
  template,
  isChoosen,
  isPreviewAvailable,
  onChooseTemplate,
  onSelectTemplate
}) => {
  const scaleIndex = CARD_WIDTH / STORY_WIDTH;
  const { t } = useTranslation();

  const history = useHistory();

  const onClick = useCallback(() => {
    if (onSelectTemplate) {
      onSelectTemplate(template.id);
    } else {
      history.push(`/dashboard/templates/stories/${template.id}`);
    }
  }, [history, onSelectTemplate, template.id]);

  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);

  return (
    <div className={b({ choosen: isChoosen })}>
      <div className={b('preview')}>
        {template.stories
          .sort((storyA, storyB) => storyA.position - storyB.position)
          .slice(0, 3)
          .map((story) => (
            <div className={b('previewItem')} key={`story-previw-card-${story.id}`}>
              {isChoosen && (
                <FreshCheckbox
                  className={b('previewCheckbox').toString()}
                  name={`choose-checkbox-${story.id}`}
                  type="round"
                  value
                />
              )}

              <StoryPreview scaleIndex={scaleIndex} story={story} />
            </div>
          ))}
      </div>

      <a className={b('title')} onClick={onClick}>
        {template.title}
      </a>
      <p className={b('desc')}>{template.description}</p>

      {isPreviewAvailable && onChooseTemplate && (
        <div className={b('btnContainer')}>
          <FreshButton
            className={b('btn')}
            size="md"
            text={t('dashboard.templates.chooseAll')}
            onClick={() => onChooseTemplate && onChooseTemplate(template.id, template.stories)}
          />
          <CustomGroupControl
            group={{
              id: template?.id,
              imageUrl: `${process.env.REACT_APP_SITE_URL}/images/group-default.jpg`,
              title: template.title,
              type: GroupType.GROUP,
              settings: {},
              stories: template.stories
                .sort((storyA, storyB) => storyA.position - storyB.position)
                .map((item) => ({
                  ...item,
                  storyData: item.widgets,
                  positionIndex: item.position
                }))
            }}
            handleCloseModal={() => setIsPreviewOpen(false)}
            handleNextGroup={() => undefined}
            handlePrevGroup={() => undefined}
            isCacheDisabled
            isFirstGroup
            isForceCloseAvailable
            isLastGroup
            isShowMockup
            isShowing={isPreviewOpen}
            isStatusBarActive
            startStoryId={undefined}
          >
            <FreshButton
              className={b('btn')}
              color="dark-grey"
              leftIcon={<IconPlay className={b('btnIcon').toString()} />}
              size="md"
              text={t('editor.header.preview')}
              onClick={() => setIsPreviewOpen(true)}
            />
          </CustomGroupControl>
        </div>
      )}
    </div>
  );
};
