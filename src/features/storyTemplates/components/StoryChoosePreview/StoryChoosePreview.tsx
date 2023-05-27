import React, { useCallback } from 'react';
import { Story, StoryPreview, StoryRenderingFallback } from '@features/stories';
import block from 'bem-cn';
import { STORY_WIDTH } from '@features/consts';
import { ErrorBoundary } from 'react-error-boundary';
import { useTranslation } from 'react-i18next';
import { FreshCheckbox } from '@components/_fresh';
import './StoryChoosePreview.scss';
import { IconPlay } from '@components';

interface StoryChoosePreviewProps {
  story: Story;
  handleChoose: (storyId: string) => void;
  isChoosen?: boolean;
}

const b = block('StoryChoosePreview');

const CARD_WIDTH = 174;

export const StoryChoosePreview: React.FC<StoryChoosePreviewProps> = ({
  story,
  handleChoose,
  isChoosen
}) => {
  const onChoose = useCallback(() => {
    handleChoose(story.id);
  }, [story.id, handleChoose]);

  const { t } = useTranslation();

  return (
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
          <button className={b('btn')} onClick={() => { }}>
            <IconPlay className={b('btnIcon').toString()} />
            {t('editor.header.preview')}
          </button>
        </div>
      </div>
    </div>
  );
};
