import React, { useEffect } from 'react';
import block from 'bem-cn';
import { useHistory, useParams } from 'react-router-dom';
import { StoriesTemplatesItemContainer, Templates, useFetchTemplates } from '@features';
import { StoriesTemplatesCatalogContainer } from '@features/storyTemplates/containers/StoriesTemplatesCatalogContainer';
import { useIsAdmin } from '@hooks';
import './StoryTemplatesRoute.scss';

const b = block('StoryTemplatesRoute');

export const StoryTemplatesRoute: React.FC = () => {
  const { category, templateId } = useParams<{
    category: Templates.Category;
    templateId?: string;
  }>();

  const history = useHistory();
  const isAdmin = useIsAdmin();

  useEffect(() => {
    if (!category) {
      history.push(`/dashboard/templates/stories`);
    }
  }, [history, category]);

  useFetchTemplates({
    category,
    isWithStories: true,
    isOnlyActive: !isAdmin
  });

  return (
    <div className={b()}>
      {!templateId ? (
        <StoriesTemplatesCatalogContainer category={category} />
      ) : (
        <StoriesTemplatesItemContainer templateId={templateId} />
      )}
    </div>
  );
};
