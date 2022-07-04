import React, { useState, useRef } from 'react';
import cn from 'classnames';
import block from 'bem-cn';
import { Icon } from '@components';

import './FreshDropArea.scss';

type PropTypes = {
  className?: string;
  handleFileChange: (params: any) => void;
  currentImage: string | ArrayBuffer | null;
  theme?: 'dark' | 'light';
  defaultImage?: string;
};

export const FreshDropArea: React.FunctionComponent<PropTypes> = ({
  className,
  handleFileChange,
  currentImage,
  theme = 'light',
  defaultImage = '/images/group-default.jpg'
}) => {
  const b = block('FreshDropArea');
  const [isHighligted, setHighligted] = useState<boolean>(false);
  const imageInputRef = useRef<HTMLInputElement | null>(null);

  const dropHandler = (e: any) => {
    e.preventDefault();
    e.stopPropagation();

    setHighligted(false);

    const dt = e.dataTransfer;
    const files = dt.files;

    handleFileChange(files);
  };

  const inputChangeHandler = () => {
    if (imageInputRef.current) {
      const files = imageInputRef.current.files;

      if (files && files.length) {
        handleFileChange(files);

        imageInputRef.current.value = '';
      }
    }
  };

  const onClick = () => {
    if (imageInputRef.current) {
      imageInputRef.current.click();
    }
  };

  return (
    <div
      className={cn(className?.toString(), `${b({ highligted: isHighligted, theme })}`)}
      role="button"
      tabIndex={0}
      onClick={onClick}
      onDragEnter={() => setHighligted(true)}
      onDragLeave={() => setHighligted(false)}
      onDragOver={() => setHighligted(true)}
      onDrop={dropHandler}
      onKeyDown={onClick}
    >
      <Icon className={`${b('icon')}`} name="image-fresh" />

      <input
        accept="image/jpeg,image/png,image/gif,image/webp"
        hidden
        ref={imageInputRef}
        type="file"
        onChange={inputChangeHandler}
      />

      <Icon className={`${b('uploadIcon')}`} name="upload" variant="editor" />

      <img className={b('image')} src={currentImage ? (currentImage as string) : defaultImage} />
    </div>
  );
};
