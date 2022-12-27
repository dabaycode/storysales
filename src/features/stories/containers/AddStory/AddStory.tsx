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
            isFilled: type === GroupsType.ONBOARDING
          }
        }
      })
    );
  };

  const handleCreateStoryFromDashboard = () => {
    if (!isEditorMode) {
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
              isFilled: type === GroupsType.ONBOARDING
            }
          }
        })
      ).then(() => {
        history.push({
          pathname: `/editor/${appId}/${type}/${groupId}`
        });
      });
    }
  };

  const handleCreateStoryByImage = async (background: BackgroundBlob) => {
    if (background.type === 'video' || background.type === 'image') {
      const newModalId = nanoid(6);

      dispatch(
        informSlice.actions.addMessage({
          id: newModalId,
          type: 'progress',
          // @ts-ignore
          text: background.value.name
        })
      );

      const { data } = await API.storage.create({
        file: background.value,
        onUploadProgress: onUploadProgress(dispatch),
        modalProgressId: newModalId
      });

      if (data && data.data && !data.error) {
        dispatch(
          fetchCreateStory({
            appId,
            groupId,
            story: {
              id: 'id',
              widgets: [],
              type: 'new',
              createdAt: DateTime.now().toSQL(),
              // status: StoryStatus.DRAFT,
              position: Object.values(state.stories).length + 1,
              background: { type: background.type, value: data.data.file_url }
            }
          })
        );
      }
    }
  };

  const handleClickImageInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const inputChangeHandler = () => {
    if (fileInputRef.current) {
      const files = fileInputRef.current.files;

      if (files && files.length) {
        if (files[0] && files[0].size / KB_IN_MB > MAX_FILE_SIZE_KB) {
          dispatch(
            informSlice.actions.addMessage({
              type: 'warn',
              text: `${t('errors.fileSize')} ${MAX_FILE_SIZE_MB}MB.`
            })
          );
        } else if (files[0].type.includes('image')) {
          handleCreateStoryByImage({ type: 'image', value: files[0] });
        } else if (files[0].type.includes('video')) {
          handleCreateStoryByImage({ type: 'video', value: files[0] });
        }

        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <>
      <button
        className={b({ editorVariant: isEditorMode })}
        onClick={handleCreateStoryFromDashboard}
      >
        <div className={b('circle')}>
          {isEditorMode ? (
            <Icon className={b('plus-icon').toString()} name="add" variant="editor" />
          ) : (
            <Icon className={b('plus-icon').toString()} name="add-large" variant="editor" />
          )}
        </div>

        <p className={b('text')}>{t('dashboard.stories.add')}</p>

        <div className={b('button-group')}>
          <button className={b('button')} onClick={handleCreateStory}>
            <Icon className={b('btn-icon').toString()} name="blank" variant="editor" />
            {t('dashboard.stories.blankStory')}
          </button>
          <button className={b('button')} onClick={handleClickImageInput}>
            <Icon className={b('btn-icon').toString()} name="image" variant="editor" />
            <input
              accept="image/jpeg,image/png,image/gif,image/webp,video/mp4,video/x-m4v,video/webm,video/ogg,video/ogv,video/avi"
              hidden
              ref={fileInputRef}
              type="file"
              onChange={inputChangeHandler}
            />
            {t('dashboard.stories.uploadImage')}
          </button>
        </div>
      </button>
    </>
  );
};

export default AddStory;
