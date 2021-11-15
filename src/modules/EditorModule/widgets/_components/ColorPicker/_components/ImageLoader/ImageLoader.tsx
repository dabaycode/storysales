import React, { useEffect } from 'react';
import block from 'bem-cn';
import { FileDrop } from 'react-file-drop';
import { Icon } from '@components';
import './ImageLoader.scss';

const b = block('ImageLoader');

interface Props {
  value: string | null;
  onLoad(image: string): void;
}

const ImageLoader: React.FunctionComponent<Props> = (props) => {
  const { onLoad, value } = props;
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [image, setImage] = React.useState<string | null>(value);

  useEffect(() => {
    setImage(value);
  }, [value]);

  const inputChangeHandler = () => {
    if (fileInputRef.current) {
      const files = fileInputRef.current.files;

      if (files && files.length) {
        handleFileChange(files);

        fileInputRef.current.value = '';
      }
    }
  };

  const handleFileChange = (files: FileList) => {
    const reader = new FileReader();
    reader.readAsDataURL(files[0]);

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
        onLoad(reader.result);
      }
    };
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
        accept="image/jpeg,image/png,image/gif,image/webp"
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
