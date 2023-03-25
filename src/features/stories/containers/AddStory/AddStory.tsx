import React from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import { GroupsType } from '@features';
import { useTranslation } from 'react-i18next';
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
  const state = useSelector((store: RootState) => store.stories);
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();
  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  let lastLayersGroupPosition = 0;

  Object.values(state.stories).forEach((story) => {
    if (story.position > lastLayersGroupPosition) {
      lastLayersGroupPosition = story.position;
    }
  });

  const handleCreateStory = () => {
    dispatch(
      fetchCreateStory({
        appId,
        groupId,
        story: getInitStoryParams(lastLayersGroupPosition + 1),
        isEditor: true
      })
    );
  };

  const handleCreateStoryFromDashboard = () => {
    dispatch(
      fetchCreateStory({
        appId,
        groupId,
        story: getInitStoryParams(lastLayersGroupPosition + 1)
      })
    ).then(() => {
      history.push({
        pathname: `/editor/${appId}/${type}/${groupId}`
      });
    });
  };

  return (
    <>
      <button
        className={b({ editorVariant: isEditorMode })}
        onClick={isEditorMode ? handleCreateStory : handleCreateStoryFromDashboard}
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
