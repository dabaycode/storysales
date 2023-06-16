import React, { useCallback } from 'react';
import {
  GroupItem,
  StoriesGroup,
  StoriesTemplatesContainer,
  StoriesTemplatesItemContainer,
  Story,
  Templates,
  useFetchTemplates
} from '@features';
import block from 'bem-cn';
import { useTranslation } from 'react-i18next';
import { useHistory } from 'react-router-dom';
import { RootState } from '@store';
import { useSelector } from 'react-redux';
import { FreshButton } from '@components/_fresh';
import { useCreateStoriesFromTemplate } from '@hooks';
import './ChooseTemplatePage.scss';

const b = block('ChooseTemplatePage');

interface ChooseTemplatePageProps {
  currentGroup: StoriesGroup;
  templateId?: string;
  onSelectTemplate: (templateId: string) => void;
}

export const ChooseTemplatePage: React.FC<ChooseTemplatePageProps> = ({
  currentGroup,
  templateId,
  onSelectTemplate
}) => {
  const { t } = useTranslation();

  useFetchTemplates({
    category: Templates.Category.STORIES,
    isWithStories: true,
    isOnlyActive: true
  });

  const currentAppId = useSelector((store: RootState) => store.appManager.current) ?? '';
  const currentGroupId = useSelector((store: RootState) => store.groups.current) ?? '';

  const [choosenStories, setChoosenStories] = React.useState<Story[]>([]);
  const [choosenTemplateId, setChoosenTemplateId] = React.useState<string>('');
  const [isContinueDisabled, setIsContinueDisabled] = React.useState<boolean>(false);

  const templates = useSelector((store: RootState) => store.templates);

  const history = useHistory();

  const handleGoToDashboard = useCallback(() => {
    history.push(`/dashboard/${currentAppId}/stories/${currentGroupId}`);
  }, []);

  const createFromTemplate = useCreateStoriesFromTemplate(
    currentAppId,
    currentGroupId,
    () => setIsContinueDisabled(true),
    handleGoToDashboard
  );

  const chooseTemplate = useCallback(
    (templateID, stories) => {
      if (choosenTemplateId === templateID) {
        setChoosenTemplateId('');
        setChoosenStories([]);
      } else {
        setChoosenTemplateId(templateID);
        setChoosenStories(stories);
      }
    },
    [choosenTemplateId]
  );

  return (
    <div className={b()}>
      <div className={b('header')}>
        <GroupItem group={currentGroup} hoveringGroup={null} isActive isDisabled />
        <div className={b('btnsContainer')}>
          <FreshButton
            className={b('btn').toString()}
            color="transparent-grey"
            size="lg"
            text={t('dashboard.templates.skipStep')}
            onClick={handleGoToDashboard}
          />
          <FreshButton
            className={b('btn').toString()}
            disabled={!choosenStories.length || isContinueDisabled}
            size="lg"
            text={`${t('dashboard.templates.continue')} (${choosenStories.length})`}
            onClick={() => createFromTemplate(choosenStories)}
          />
        </div>
      </div>
      <div className={b('container')}>
        {!templateId ? (
          <StoriesTemplatesContainer
            choosenTemplateId={choosenTemplateId}
            isLoading={templates.status === 'pending' || templates.status === 'idle'}
            templates={templates.templates}
            onChooseTemplate={(currentTemplateId: string, stories: Story[]) => {
              chooseTemplate(currentTemplateId, stories);
            }}
            onSelectTemplate={onSelectTemplate}
          />
        ) : (
          <StoriesTemplatesItemContainer
            choosenStoriesInit={choosenStories}
            templateId={templateId}
            onBack={() => onSelectTemplate('')}
            onChoose={setChoosenStories}
          />
        )}
      </div>
    </div>
  );
};
