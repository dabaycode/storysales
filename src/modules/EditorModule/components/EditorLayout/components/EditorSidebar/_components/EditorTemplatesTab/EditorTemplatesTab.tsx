import React, { useCallback, useState } from 'react';
import block from 'bem-cn';
import { GroupsType, Templates, useFetchTemplates } from '@features';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '@store';
import SimpleBar from 'simplebar-react';
import { useTranslation } from 'react-i18next';
import { useCreateStoriesFromTemplate, useIsAdmin } from '@hooks';
import { EditorTemplateItems } from '../EditorTemplateItems';
import { EditorTemplateCard } from '../EditorTemplateCard';
import 'simplebar-react/dist/simplebar.min.css';
import './EditorTemplatesTab.scss';

const b = block('EditorTemplatesTab');

export const EditorTemplatesTab: React.FC = () => {
  const { appId, groupId, type, category } = useParams<{
    appId?: string;
    groupId?: string;
    type?: GroupsType;
    category?: Templates.Category;
  }>();

  const [templateId, setTemplateId] = useState<string | null>(null);

  const templates = useSelector((store: RootState) => store.templates);
  const currentTemplate = templates.templates.find((template) => template.id === templateId);
  const isLoading = templates.status === 'pending';

  const { t } = useTranslation();

  const isAdmin = useIsAdmin();

  const currentGroup = useSelector((store: RootState) =>
    store.groups.groups.find((group) => group.id === groupId)
  );

  const currentOnboarding = useSelector((store: RootState) =>
    store.onboardings.onboardings.find((group) => group.id === groupId)
  );

  const createFromTemplate = useCreateStoriesFromTemplate({
    currentAppId: appId ?? '',
    currentGroup: type === GroupsType.GROUP ? currentGroup : currentOnboarding,
    templateSettings: currentTemplate?.settings
  });

  const getCategory = useCallback(() => {
    if (!type) {
      return undefined;
    }

    if (type === GroupsType.TEMPLATE && category) {
      return category;
    }

    if (type === GroupsType.ONBOARDING) {
      return Templates.Category.ONBOARDING;
    }

    return Templates.Category.STORIES;
  }, [category, type]);

  useFetchTemplates({
    category: getCategory(),
    isWithStories: true,
    isOnlyActive: !isAdmin
  });

  const handleBack = () => {
    setTemplateId(null);
  };

  const handleChooseAll = () => {
    const stories = Object.values(currentTemplate?.stories ?? {});
    createFromTemplate(stories);
  };
  const handleChooseStory = (layersGroupId: string) => {
    const story = currentTemplate?.stories[layersGroupId];

    if (story) {
      createFromTemplate([story]);
    }
  };

  return (
    <>
      {currentTemplate ? (
        <EditorTemplateItems
          stories={currentTemplate.stories}
          template={currentTemplate}
          onBack={handleBack}
          onChooseAll={handleChooseAll}
          onChooseStory={handleChooseStory}
        />
      ) : (
        <SimpleBar style={{ maxHeight: '100%' }}>
          <div className={b()}>
            <>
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
                          onClick={(id: string) => setTemplateId(id)}
                        />
                      ))}
                    </>
                  )}
                </>
              )}
            </>
          </div>
        </SimpleBar>
      )}
    </>
  );
};
