import React, { useCallback, useState } from 'react';
import { Story, StoryPreview, StoryRenderingFallback } from '@features/stories';
import block from 'bem-cn';
import { STORY_WIDTH } from '@features/consts';
import { ErrorBoundary } from 'react-error-boundary';
import { useTranslation } from 'react-i18next';
import { CustomGroupControl, GroupType } from '@storysdk/react';
import { StoriesTemplateBase } from '@features/storyTemplates/types';
import { IconPlay } from '@components';
import { FreshCheckbox } from '@components/_fresh';
import './StoryChoosePreview.scss';

interface StoryChoosePreviewProps {
  template: StoriesTemplateBase;
  story: Story;
  stories: Story[];
  handleChoose: (story: Story) => void;
  isChoosen?: boolean;
}

const b = block('StoryChoosePreview');

const CARD_WIDTH = 174;

export const StoryChoosePreview: React.FC<StoryChoosePreviewProps> = ({
  story,
  template,
  stories,
  handleChoose,
  isChoosen
}) => {
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);

  const onChoose = useCallback(() => {
    handleChoose(story);
  }, [story, handleChoose]);

  const { t } = useTranslation();

  return (
    <>
      <div className={b({ choosen: isChoosen })}>
        <FreshCheckbox
          className={b('checkbox').toString()}
          name={`choose-checkbox-${story.id}`}
          type="round"
          value={!!isChoosen}
          onChange={onChoose}
        />
        <ErrorBoundary FallbackComponent={StoryRenderingFallback}>
          <StoryPreview scaleIndex={CARD_WIDTH / STORY_WIDTH} story={story} />
        </ErrorBoundary>

        <div className={b('overlay')}>
          <div className={b('mainButtons')}>
            <button className={b('btn')} onClick={onChoose}>
              {isChoosen ? t('dashboard.templates.unchoose') : t('dashboard.templates.choose')}
            </button>
            <button
              className={b('btn')}
              onClick={() => {
                setIsPreviewOpen(true);
              }}
            >
              <IconPlay className={b('btnIcon').toString()} />
              {t('editor.header.preview')}
            </button>
          </div>
        </div>
      </div>

      <CustomGroupControl
        group={{
          id: template.id,
          imageUrl: `${process.env.REACT_APP_SITE_URL}/images/group-default.jpg`,
          title: template.title,
          type: GroupType.GROUP,
          settings: {},
          stories: stories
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
        startStoryId={story.id}
      />
    </>
  );
};
