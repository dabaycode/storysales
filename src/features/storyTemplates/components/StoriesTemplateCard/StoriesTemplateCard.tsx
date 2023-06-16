import React, { useCallback, useMemo, useState } from 'react';
import block from 'bem-cn';
import {
  DeleteTemplateModal,
  STORY_WIDTH,
  StoriesTemplateBase,
  Story,
  StoryPreview,
  Templates
} from '@features';
import { useTranslation } from 'react-i18next';
import { useHistory } from 'react-router-dom';
import { CustomGroupControl, GroupType } from '@storysdk/react';
import Skeleton from 'react-loading-skeleton';
import { FreshButton, FreshCheckbox } from '@components/_fresh';
import { Icon, IconPlay } from '@components';
import './StoriesTemplateCard.scss';
import { getInitStoryParams } from '@utils';

const b = block('StoriesTemplateCard');

interface StoriesTemplateCardProps {
  template?: StoriesTemplateBase;
  isPreviewAvailable?: boolean;
  isChoosen?: boolean;
  isLoading?: boolean;
  isAdmin?: boolean;
  onPublish?: (id: string) => void;
  onUnpublish?: (id: string) => void;
  onRemove?: (id: string) => void;
  onChooseTemplate?: (templateId: string, stories: Story[]) => void;
  onSelectTemplate?: (templateId: string) => void;
}

const CARD_WIDTH = 96;
const PREVIEW_STORIES_COUNT = 3;

export const StoriesTemplateCard: React.FC<StoriesTemplateCardProps> = ({
  template,
  isChoosen,
  isLoading,
  isAdmin,
  isPreviewAvailable,
  onChooseTemplate,
  onSelectTemplate,
  onPublish,
  onUnpublish,
  onRemove
}) => {
  const scaleIndex = CARD_WIDTH / STORY_WIDTH;
  const { t } = useTranslation();

  const history = useHistory();

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);

  const onClick = useCallback(() => {
    if (!template) return;

    if (onSelectTemplate) {
      onSelectTemplate(template.id);
    } else {
      history.push(
        `/dashboard/templates/${template.category === Templates.Category.STORIES ? 'stories' : 'onboarding'
        }/${template.id}`
      );
    }
  }, [history, onSelectTemplate, template?.id, template?.category]);

  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);

  const storiesFromTemplate = useMemo(
    () =>
      template?.stories
        .slice(0, PREVIEW_STORIES_COUNT)
        .sort((storyA, storyB) => storyA.position - storyB.position),
    [template?.stories]
  );

  const storiesToRender = useMemo(
    () =>
      storiesFromTemplate?.concat(
        Array.from({ length: PREVIEW_STORIES_COUNT - storiesFromTemplate.length }).map(() =>
          getInitStoryParams(undefined, undefined, true)
        )
      ),
    [storiesFromTemplate]
  );

  if (isLoading || !template) {
    return (
      <div className={b()}>
        <div className={b('preview')}>
          {Array.from({ length: 3 }).map((_, index) => (
            <div className={b('previewItem')} key={`story-load-card-${index}`}>
              <Skeleton height="100%" />
            </div>
          ))}
        </div>

        <Skeleton className={b('title').toString()} height={20} />
        <Skeleton className={b('desc').toString()} height={20} />
      </div>
    );
  }

  return (
    <>
      <div className={b({ choosen: isChoosen })}>
        <div className={b('preview')}>
          {storiesToRender?.map((story) => (
            <div className={b('previewItem')} key={`story-preveiw-card-${story.id}`}>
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

        {isPreviewAvailable && onChooseTemplate && template.stories.length > 0 && (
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
                stories: [...template.stories]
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

        {isAdmin && (
          <div className={b('actionsContainer')}>
            {!template.active && onPublish && (
              <FreshButton
                color="transparent-grey"
                size="sm"
                text={t('dashboard.stories.publish')}
                onClick={() => onPublish(template.id)}
              />
            )}

            {template.active && onUnpublish && (
              <FreshButton
                color="transparent-grey"
                size="sm"
                text={t('dashboard.stories.removeToDraft')}
                onClick={() => onUnpublish(template.id)}
              />
            )}

            {onRemove && (
              <FreshButton
                color="transparent-grey"
                size="sm"
                text={t('dashboard.stories.delete')}
                onClick={() => setIsDeleteModalOpen(true)}
              />
            )}
          </div>
        )}
      </div>

      <DeleteTemplateModal
        handleDeleteTemplate={() => onRemove && onRemove(template.id)}
        isOpen={isDeleteModalOpen}
        title={template.title}
        onClose={() => setIsDeleteModalOpen(false)}
      />
    </>
  );
};
