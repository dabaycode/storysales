import React, { useEffect } from 'react';
import block from 'bem-cn';
import { FileDrop } from 'react-file-drop';
import { RootState, useAppDispatch } from '@store';
import { informSlice } from '@features';
import { Icon } from '@components';
import './ImageLoader.scss';

const b = block('ImageLoader');

interface Props {
  withVideo?: boolean;
  value: string | null;
  onLoad(type: 'image' | 'video', file: Blob | string): void;
}

const MAX_FILE_SIZE_KB = 50000;
const KB_IN_MB = 1024;

const ImageLoader: React.FunctionComponent<Props> = (props) => {
  const dispatch = useAppDispatch();

  const { onLoad, value, withVideo } = props;
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [image, setImage] = React.useState<string | null>(value);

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
              text: 'File size must not exceed 50MB.'
            })
          );
        } else if (files[0].type.includes('image')) {
          onLoad('image', files[0]);
        } else if (files[0].type.includes('video') && withVideo) {
          setImage(null);
          onLoad('video', files[0]);
        }

        fileInputRef.current.value = '';
      }
    }
  };

  // const handleFileChange = (files: FileList) => {
  //   onLoad('image', files[0]);
  //   const reader = new FileReader();
  //   reader.readAsDataURL(files[0]);

  //   reader.onload = () => {
  //     if (typeof reader.result === 'string') {
  //       setImage(reader.result);
  //     }
  //   };
  // };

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
        accept={`image/jpeg,image/png,image/gif,image/webp${
          withVideo ? ',video/mp4,video/x-m4v,video/webm,video/ogg,video/ogv,video/avi' : ''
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
