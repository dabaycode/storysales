import React, { useCallback, useEffect } from 'react';
import {
  GroupItem,
  GroupsType,
  StoriesGroup,
  StoriesTemplateBase,
  StoriesTemplatesContainer,
  StoriesTemplatesItemContainer,
  Story,
  StoryLayer,
  StoryLayers,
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
    category:
      currentGroup.type === GroupsType.GROUP
        ? Templates.Category.STORIES
        : Templates.Category.ONBOARDING,
    isWithStories: true,
    isOnlyActive: true
  });

  const currentAppId = useSelector((store: RootState) => store.appManager.current?.id) ?? '';
  const currentGroupId = useSelector((store: RootState) => store.groups.current) ?? '';

  const [currentTemplate, setCurrentTemplate] = React.useState<StoriesTemplateBase | null>(null);

  const [chosenStories, setChosenStories] = React.useState<StoryLayer[]>([]);
  const [isContinueDisabled, setIsContinueDisabled] = React.useState<boolean>(false);

  const templates = useSelector((store: RootState) => store.templates);

  useEffect(() => {
    if (templateId) {
      setCurrentTemplate(
        templates.templates.find((template) => template.id === templateId) ?? null
      );
    } else {
      setCurrentTemplate(null);
    }
  }, [templateId, templates.templates]);

  const history = useHistory();

  const handleGoToDashboard = useCallback(() => {
    history.push(
      `/dashboard/${currentAppId}/${currentGroup.type === GroupsType.GROUP ? 'stories' : 'onboarding'
      }/${currentGroupId}`
    );
  }, [currentAppId, currentGroupId, history, currentGroup]);

  const chooseTemplate = useCallback(
    (templateID, stories) => {
      if (currentTemplate?.id === templateID) {
        setChosenStories([]);
        setCurrentTemplate(null);
      } else {
        setChosenStories(stories);
        setCurrentTemplate(
          templates.templates.find((template) => template.id === templateID) ?? null
        );
      }
    },
    [currentTemplate, templates.templates]
  );

  const createFromTemplate = useCreateStoriesFromTemplate({
    currentAppId,
    currentGroup,
    templateSettings: currentTemplate?.settings,
    onBeforeCreating: () => setIsContinueDisabled(true),
    onAfterCreating: handleGoToDashboard
  });

  const chooseStory = useCallback(
    (story: Story) => {
      if (chosenStories.find((currentStory) => currentStory.id === story.layerData.layersGroupId)) {
        setChosenStories((prev) =>
          prev.filter((prevStory) => prevStory.id !== story.layerData.layersGroupId)
        );
      } else if (currentTemplate) {
        const storyLayer = Object.values(currentTemplate.stories).find(
          (currentLayer) => currentLayer.id === story.layerData.layersGroupId
        );

        if (!storyLayer) {
          return;
        }

        setChosenStories((prev) => [...prev, storyLayer]);
      }
    },
    [chosenStories, currentTemplate]
  );

  const chooseAllStories = useCallback(() => {
    if (chosenStories.length) {
      setChosenStories([]);
    } else if (currentTemplate) {
      setChosenStories(Object.values(currentTemplate.stories));
    }
  }, [chosenStories.length, currentTemplate]);

  useEffect(() => {
    if (templates.status === 'loaded' && !templates.templates.length) {
      handleGoToDashboard();
    }
  }, [handleGoToDashboard, templates]);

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
            disabled={!chosenStories.length || isContinueDisabled}
            size="lg"
            text={`${t('dashboard.templates.continue')} (${chosenStories.length})`}
            onClick={() => createFromTemplate(chosenStories)}
          />
        </div>
      </div>
      <div className={b('container')}>
        {!templateId ? (
          <StoriesTemplatesContainer
            choosenTemplateId={currentTemplate?.id ?? ''}
            isLoading={templates.status === 'pending' || templates.status === 'idle'}
            templates={templates.templates}
            onChooseTemplate={(currentTemplateId: string, stories: StoryLayers) => {
              chooseTemplate(currentTemplateId, Object.values(stories));
            }}
            onSelectTemplate={onSelectTemplate}
          />
        ) : (
          <StoriesTemplatesItemContainer
            chosenStories={chosenStories.map((story) => story.layers[story.activeLayerId])}
            templateId={templateId}
            onBack={() => onSelectTemplate('')}
            onChooseAllStories={chooseAllStories}
            onChooseStory={chooseStory}
          />
        )}
      </div>
    </div>
  );
};
