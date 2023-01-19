import React from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import { API } from '@services';
import { DateTime } from 'luxon';
import { GroupsType, informSlice, KB_IN_MB, MAX_FILE_SIZE_KB, MAX_FILE_SIZE_MB } from '@features';
import { BackgroundBlob } from '@features/stories/types';
import { nanoid } from 'nanoid';
import { onUploadProgress } from '@features/inform/utils';
import { useTranslation } from 'react-i18next';
import { Icon } from '@components';
import { fetchCreateStory } from '../../storiesSlice';
import './AddStory.scss';

const b = block('AddStory');

interface Props {
  type: GroupsType;
  isEditorMode?: boolean;
}

const AddStory: React.FC<Props> = ({ isEditorMode, type }) => {
  const history = useHistory();
  const state = useSelector((store: RootState) => store.stories);
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();
  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const handleCreateStory = () => {
    dispatch(
      fetchCreateStory({
        appId,
        groupId,
        story: {
          id: 'id',
          type: 'new',
          widgets: [],
          createdAt: DateTime.now().toSQL(),
          position: Object.values(state.stories).length + 1,
          background: {
            type: 'color',
            value: '#ffffff',
            isFilled: true
          }
        }
      })
    );
  };

  const handleCreateStoryFromDashboard = () => {
    dispatch(
      fetchCreateStory({
        appId,
        groupId,
        story: {
          id: 'id',
          widgets: [],
          type: 'new',
          createdAt: DateTime.now().toSQL(),
          position: Object.values(state.stories).length + 1,
          background: {
            type: 'color',
            value: '#ffffff',
            isFilled: true
          }
        }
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
