import React from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router-dom';
import { RootState, useAppDispatch } from '@store';
import { API } from '@services';
import { DateTime } from 'luxon';
import { Icon, CropImageModal, DropArea, CropProps } from '@components';
import { fetchCreateStory } from '../../storiesSlice';
import './AddStory.scss';
import { StoryStatus } from '../../types';

const b = block('AddStory');

interface Props {
  editorVariant?: boolean;
}

const AddStory: React.FC<Props> = (props) => {
  const history = useHistory();
  const [isOpen, setOpen] = React.useState(false);
  const state = useSelector((store: RootState) => store.stories);
  const { appId, groupId } = useParams<{ appId: string; groupId: string }>();
  const dispatch = useAppDispatch();
  const imageInputRef = React.useRef<HTMLInputElement | null>(null);
  const imageFiles = React.useRef<File[] | FileList | null>(null);
  const [imageDataUrl, setImageDataUrl] = React.useState<string | ArrayBuffer | null>(null);

  const handleCreateStory = () => {
    dispatch(
      fetchCreateStory({
        appId,
        groupId,
        story: {
          id: 'id',
          widgets: [],
          createdAt: DateTime.now().toSQL(),
          status: StoryStatus.DRAFT,
          position: Object.values(state.stories).length + 1,
          background: { type: 'color', value: '#ffffff' }
        }
      })
    );
  };

  const handleCreateStoryFromDashboard = () => {
    if (!props.editorVariant) {
      dispatch(
        fetchCreateStory({
          appId,
          groupId,
          story: {
            id: 'id',
            widgets: [],
            createdAt: DateTime.now().toSQL(),
            status: StoryStatus.DRAFT,
            position: Object.values(state.stories).length + 1,
            background: { type: 'color', value: '#ffffff' }
          }
        })
      ).then(() => {
        history.push({
          pathname: `/editor/${appId}/${groupId}`
        });
      });
    }
  };

  const handleCreateStoryByImage = async (params: CropProps) => {
    const { data } = await API.storage.create({ file: params.blob });

    if (data && data.data && !data.error) {
      dispatch(
        fetchCreateStory({
          appId,
          groupId,
          story: {
            id: 'id',
            widgets: [],
            createdAt: DateTime.now().toSQL(),
            status: StoryStatus.DRAFT,
            position: Object.values(state.stories).length + 1,
            background: { type: 'image', value: data.data.file_url }
          }
        })
      );
      setOpen(false);
    }
  };

  const handleCloseCropImageModal = () => {
    setOpen(false);
  };

  const handleImageInputChange = () => {
    if (imageInputRef.current) {
      const files = imageInputRef.current.files;

      if (files && files.length) {
        imageFiles.current = files;

        const reader = new FileReader();

        reader.readAsDataURL(files[0]);

        reader.onload = () => {
          setImageDataUrl(reader.result);
          setOpen(true);
        };

        imageInputRef.current.value = '';
      }
    }
  };

  const handleClickImageInput = () => {
    if (imageInputRef.current) {
      imageInputRef.current.click();
    }
  };

  return (
    <>
      <button
        className={b({ editorVariant: props.editorVariant })}
        onClick={handleCreateStoryFromDashboard}
      >
        <div className={b('circle')}>
          {props.editorVariant ? (
            <Icon className={b('plus-icon').toString()} name="add" variant="editor" />
          ) : (
            <Icon className={b('plus-icon').toString()} name="add-large" variant="editor" />
          )}
        </div>

        {!props.editorVariant && <p className={b('text')}>Add new story</p>}

        <div className={b('button-group')}>
          <button className={b('button')} onClick={handleCreateStory}>
            <Icon className={b('btn-icon').toString()} name="blank" variant="editor" />
            Blank story
          </button>
          <button className={b('button')} onClick={handleClickImageInput}>
            <Icon className={b('btn-icon').toString()} name="image" variant="editor" />
            <input
              accept="image/jpeg,image/png,image/gif,image/webp"
              hidden
              ref={imageInputRef}
              type="file"
              onChange={handleImageInputChange}
            />
            Upload image
          </button>
        </div>
      </button>
      <CropImageModal
        aspectRatio={390 / 694}
        height={694}
        image={imageDataUrl}
        isOpen={isOpen}
        width={390}
        onClose={handleCloseCropImageModal}
        onCrop={handleCreateStoryByImage}
      />
    </>
  );
};

export default AddStory;
