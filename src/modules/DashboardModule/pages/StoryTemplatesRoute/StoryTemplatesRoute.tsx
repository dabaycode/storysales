import React, { useEffect } from 'react';
import block from 'bem-cn';
import { useHistory, useParams } from 'react-router-dom';
import { GroupsLine, StoriesTemplatesItemContainer, fetchGroups, groupsSlice } from '@features';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState, useAppDispatch } from '@store';
import { StoriesTemplatesCatalogContainer } from '@features/storyTemplates/containers/StoriesTemplatesCatalogContainer';
import './StoryTemplatesRoute.scss';

const b = block('StoryTemplatesRoute');

export const StoryTemplatesRoute: React.FC = () => {
  const { appId, tab, templateId } = useParams<{
    appId?: string;
    tab?: 'stories' | 'onboarding';
    templateId?: string;
  }>();
  const groupsList = useSelector((store: RootState) => store.groups);
  const dispatch = useAppDispatch();
  const history = useHistory();

  const { t } = useTranslation();

  useEffect(() => {
    if (!tab) {
      history.push(`/dashboard/templates/stories`);
    }
  }, [history, tab]);

  const handleGroupsLoad = (id: string) => {
    dispatch(fetchGroups({ appId: id }));
  };

  const handleGroupSelect = (id: string) => {
    history.push(`/dashboard/${appId}/stories/${id}`);

    dispatch(groupsSlice.actions.select(id));
  };

  return (
    <div className={b()}>
      {!templateId ? (
        <StoriesTemplatesCatalogContainer tab={tab} />
      ) : (
        <StoriesTemplatesItemContainer />
      )}
    </div>
  );
};
