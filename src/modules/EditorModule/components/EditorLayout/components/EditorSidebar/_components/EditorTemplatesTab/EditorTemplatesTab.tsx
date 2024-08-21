import React, { useState } from 'react';
import block from 'bem-cn';
import { GroupsType, Templates } from '@features';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import SimpleBar from 'simplebar-react';
import { useTranslation } from 'react-i18next';
import { useCurrentStoriesSlice } from '@features/stories/hooks';
import { template } from 'lodash';
import { useCreateStoriesFromTemplate } from '@hooks';
import { EditorTemplateItems } from '../EditorTemplateItems';
import { EditorTemplateCard } from '../EditorTemplateCard';
import 'simplebar-react/dist/simplebar.min.css';
import './EditorTemplatesTab.scss';

const b = block('EditorTemplatesTab');

export const EditorTemplatesTab: React.FC = () => {
  const { appId, groupId, templateId, type } = useParams<{
    appId?: string;
    groupId?: string;
    templateId?: string;
    type?: GroupsType;
    category?: Templates.Category;
  }>();

  const dispatch = useAppDispatch();
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
  const currentStoriesSlice = useCurrentStoriesSlice(type);

  const templates = useSelector((store: RootState) => store.templates);
  const openTab = useSelector((store: RootState) => store.stories.editor.openTab);
  const selectedTemplate = templates.templates.find(
    (template) => template.id === selectedTemplateId
  );
  const isLoading = templates.status === 'pending';

  const { t } = useTranslation();

  const currentGroup = useSelector((store: RootState) =>
    store.groups.groups.find((group) => group.id === groupId)
  );

  const currentOnboarding = useSelector((store: RootState) =>
    store.onboardings.onboardings.find((group) => group.id === groupId)
  );

  const currentTemplate = useSelector((store: RootState) =>
    store.templates.templates.find((group) => group.id === templateId)
  );

  const getCurrentGroup = () => {
    if (type === GroupsType.TEMPLATE) {
      return currentTemplate;
    }

    if (type === GroupsType.ONBOARDING) {
      return currentOnboarding;
    }

    return currentGroup;
  };

  const createFromTemplate = useCreateStoriesFromTemplate({
    currentAppId: appId,
    currentGroup: getCurrentGroup(),
    templateSettings: selectedTemplate?.settings
  });

  const handleBack = () => {
    setSelectedTemplateId(null);
  };

  const handleChooseAll = () => {
    const stories = Object.values(selectedTemplate?.stories ?? {});
    createFromTemplate(stories);
  };

  const handleChooseStory = (layersGroupId: string) => {
    const story = selectedTemplate?.stories[layersGroupId];

    if (story) {
      createFromTemplate([story], openTab?.tab === 'templates');

      if (openTab?.tab === 'templates') {
        dispatch(currentStoriesSlice.actions.setOpenTab(undefined));
      }
    }
  };

  return (
    <>
      {selectedTemplate ? (
        <EditorTemplateItems
          stories={selectedTemplate.stories}
          template={selectedTemplate}
          onBack={handleBack}
          onChooseAll={handleChooseAll}
          onChooseStory={handleChooseStory}
        />
      ) : (
        <SimpleBar style={{ maxHeight: '100%' }}>
          <div className={b()}>
            {!isLoading && templates.templates?.length === 0 ? (
              <div className={b('empty')}>{t('editor.noTemplates')}</div>
            ) : (
              <>
                {isLoading ? (
                  <>
                    {Array.from({ length: 3 }).map((_, index) => (
                      <EditorTemplateCard isLoading key={`loading-template-${index}`} />
                    ))}
                  </>
                ) : (
                  <>
                    {templates.templates.map((template) => (
                      <EditorTemplateCard
                        key={`editor-template-${template.id}`}
                        template={template}
                        onClick={(id: string) => setSelectedTemplateId(id)}
                      />
                    ))}
                  </>
                )}
              </>
            )}
          </div>
        </SimpleBar>
      )}
    </>
  );
};
