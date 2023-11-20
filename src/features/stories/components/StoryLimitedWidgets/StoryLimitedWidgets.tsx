import React from 'react';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import './StoryLimitedWidgets.scss';
import { useHistory } from 'react-router-dom';
import { Story, fetchUpdateStory } from '@features';
import { useAppDispatch } from '@store';
import { FreshButton } from '@components/_fresh';
import { Icon } from '@components';

const b = block('StoryLimitedWidgets');

interface StoryLimitedWidgetsProps {
  story: Story;
  interactiveWidgetIds: string[];
  appId?: string;
  groupId?: string;
  isEditorMode?: boolean;
  borderRadius?: number;
}

export const StoryLimitedWidgets: React.FC<StoryLimitedWidgetsProps> = ({
  story,
  interactiveWidgetIds,
  appId,
  groupId,
  isEditorMode,
  borderRadius
}) => {
  const { t } = useTranslation();
  const history = useHistory();
  const dispatch = useAppDispatch();
  const handleDeleteWidgets = () => {
    const newStory = {
      ...story,
      widgets: story.widgets.filter((widget) => !interactiveWidgetIds.includes(widget.id))
    };

    dispatch(
      fetchUpdateStory({
        appId,
        groupId,
        story: newStory
      })
    );
  };

  return (
    <div
      className={b({ editor: isEditorMode })}
      style={{
        borderRadius
      }}
    >
      <p className={b('text')}>{t('plans.widgetFromAnotherPlanText')}</p>
      <FreshButton
        className={b('button')}
        leftIcon={<Icon name="upgrade-arrow" />}
        size="md"
        text={t('plans.upgrade')}
        onClick={() => {
          history.push('/account/plans');
        }}
      />

      <FreshButton
        className={b('button')}
        color="white"
        leftIcon={<Icon name="delete" />}
        size="md"
        text={t('dashboard.stories.delete')}
        onClick={handleDeleteWidgets}
      />
    </div>
  );
};
