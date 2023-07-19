import React, { useEffect } from 'react';
import block from 'bem-cn';
import { FileDrop } from 'react-file-drop';
import { useAppDispatch } from '@store';
import { useTranslation } from 'react-i18next';
import {
  informSlice,
  KB_IN_MB,
  MAX_FILE_SIZE_KB,
  MAX_FILE_SIZE_MB,
  MAX_VIDEO_DURATION_SEC
} from '@features';
import { Icon } from '@components';
import './ImageLoader.scss';

const b = block('ImageLoader');

interface Props {
  withVideo?: boolean;
  value: string | null;
  onLoad(type: 'image' | 'video', file: Blob | string, metadata?: any): void;
}

const ImageLoader: React.FunctionComponent<Props> = (props) => {
  const dispatch = useAppDispatch();

  const { onLoad, value, withVideo } = props;
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [image, setImage] = React.useState<string | null>(value);

  const { t } = useTranslation();

  useEffect(() => {
    setImage(value);
  }, [value]);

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
          onLoad('image', files[0]);
        } else if (files[0].type.includes('video') && withVideo) {
          if (setImage) {
            setImage(null);
          }
          const file = files[0];
          const fileURL = URL.createObjectURL(file);
          const video = document.createElement('video');
          video.src = fileURL;
          video.onloadedmetadata = () => {
            const duration = video.duration;

            if (duration > MAX_VIDEO_DURATION_SEC) {
              dispatch(
                informSlice.actions.addMessage({
                  type: 'warn',
                  text: `${t('errors.videoDuration')} ${MAX_VIDEO_DURATION_SEC} sec.`
                })
              );
            } else {
              onLoad('video', file, { duration });
            }

            video.remove();
          };
        }

        fileInputRef.current.value = '';
      }
    }
  };

  const onTargetClick = () => {
    if (fileInputRef && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div className={b()}>
      {image ? (
        <div className={b('img')} style={{ backgroundImage: `url("${image}")` }}>
          <button className={b('reset')} onClick={onTargetClick}>
            <Icon className={b('iconEdit').toString()} name="upload" variant="editor" />
          </button>
        </div>
      ) : (
        <FileDrop className={b('fileDrop').toString()} onTargetClick={onTargetClick}>
          <div className={b('fileDropTarget')}>
            <Icon className={b('icon').toString()} name="image" variant="editor" />
            <div className={b('title')}>
              Drag and Drop here or <span className={b('fileInputControl')}>Choose File</span>
            </div>
          </div>
        </FileDrop>
      )}
      <input
        accept={`image/jpeg,image/png,image/gif,image/webp${withVideo ? ',video/mp4,video/x-m4v,video/webm,video/ogg,video/ogv,video/avi' : ''
          }`}
        className={b('fileInput')}
        hidden
        ref={fileInputRef}
        type="file"
        onChange={inputChangeHandler}
      />
    </div>
  );
};

export default ImageLoader;
