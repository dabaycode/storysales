import React from 'react';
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

  const onFileInputChange = (event: { target: { files: any } }) => {
    const { files } = event.target;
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
            <Icon className={b('icon').toString()} name="image" variant="editor" />
          </button>
        </div>
      ) : (
        <FileDrop className={b('fileDrop')} onTargetClick={onTargetClick}>
          <Icon className={b('icon').toString()} name="image" variant="editor" />
          <div className={b('title')}>
            Drag and Drop here or <button className={b('fileInputControl')}>Chose File</button>
          </div>
        </FileDrop>
      )}
      <input
        accept=".png, .jpg, .jpeg"
        className={b('fileInput')}
        ref={fileInputRef}
        type="file"
        onChange={onFileInputChange}
      />
    </div>
  );
};

export default ImageLoader;
