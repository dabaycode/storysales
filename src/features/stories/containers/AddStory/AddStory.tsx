import React from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import {
  AppCollaborationFeatures,
  GroupsType,
  Templates,
  fetchCreateTemplateStory,
  useGetActionByAccess,
  useGetActionByCollaboratorRole
} from '@features';
import { useTranslation } from 'react-i18next';
import { StoryEditorAction, useStoryEditorDispatch } from '@modules';
import { useCurrentStoriesType, useGetCurrentApp } from '@features/stories/hooks';
import { AppFeatures } from '@features/user/consts';
import { Icon } from '@components';
import { getInitStoryParams } from '@utils';
import { fetchCreateStory } from '../../storiesSlice';
import './AddStory.scss';

const b = block('AddStory');

interface AddStoryProps {
  type: GroupsType;
  isEditorMode?: boolean;
}

const AddStory: React.FC<AddStoryProps> = ({ isEditorMode, type }) => {
  const history = useHistory();
  const currentStoriesType = useCurrentStoriesType(type);
  const stories = useSelector((store: RootState) => store[currentStoriesType]);
  const { appId, groupId, templateId, category } = useParams<{
    appId: string;
    groupId: string;
    templateId?: string;
    category?: Templates.Category;
  }>();
  const dispatch = useAppDispatch();
  const storyEditorDispatch = useStoryEditorDispatch();

  const { t } = useTranslation();

  let lastLayersGroupPosition = 0;

  Object.values(stories.stories).forEach((story) => {
    if (story.position > lastLayersGroupPosition) {
      lastLayersGroupPosition = story.position;
    }
  });

  const currentApp = useGetCurrentApp();
  const onActionClick = useGetActionByAccess(currentApp);
  const onActionClickCollaborator = useGetActionByCollaboratorRole(currentApp);

  const handleCreateStory = () => {
    storyEditorDispatch &&
      storyEditorDispatch({
        type: StoryEditorAction.SET_SELECTED_WIDGETS_IDS,
        payload: []
      });

    if (templateId && type === GroupsType.TEMPLATE) {
      dispatch(
        fetchCreateTemplateStory({
          templateId,
          story: getInitStoryParams(lastLayersGroupPosition + 1),
          isEditor: isEditorMode
        })
      );
    } else {
      dispatch(
        fetchCreateStory({
          appId,
          groupId,
          story: getInitStoryParams(lastLayersGroupPosition + 1),
          isEditor: isEditorMode
        })
      );
    }

    if (!isEditorMode) {
      if (type === GroupsType.TEMPLATE) {
        history.push({
          pathname: `/editor/template/${templateId}/${category}`
        });
      } else {
        history.push({
          pathname: `/editor/${appId}/${type}/${groupId}`
        });
      }
    }
  };

  return (
    <>
      <button
        className={b({ editorVariant: isEditorMode })}
        onClick={() =>
          onActionClickCollaborator(
            type === GroupsType.ONBOARDING
              ? AppCollaborationFeatures.CREATE_ONBOARDING
              : AppCollaborationFeatures.CREATE_STORIES,
            () => {
              onActionClick(
                type === GroupsType.ONBOARDING
                  ? AppFeatures.CREATE_ONBOARDING
                  : AppFeatures.CREATE_STORIES,
                handleCreateStory
              );
            }
          )
        }
      >
        <div className={b('circle')}>
          {isEditorMode ? (
            <Icon className={b('plus-icon').toString()} name="add" variant="editor" />
          ) : (
            <Icon className={b('plus-icon').toString()} name="add-large" variant="editor" />
          )}
        </div>

        <p className={b('text')}>{t('dashboard.stories.add')}</p>
      </button>
    </>
  );
};

export default AddStory;
