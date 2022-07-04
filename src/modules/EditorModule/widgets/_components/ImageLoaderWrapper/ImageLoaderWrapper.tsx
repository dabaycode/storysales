import React, { ReactElement, useRef } from 'react';
import block from 'bem-cn';
import { useAppDispatch } from '@store';
import { informSlice, KB_IN_MB, MAX_FILE_SIZE_KB, MAX_FILE_SIZE_MB } from '@features';
import cn from 'classnames';
import './ImageLoaderWrapper.scss';
import { useTranslation } from 'react-i18next';

const b = block('ImageLoaderWrapper');

interface Props {
  children: ReactElement;
  className?: string;
  withVideo?: boolean;
  setImage?(url: string | null): void;
  onLoad(type: 'image' | 'video', file: Blob | string): void;
}

export const ImageLoaderWrapper: React.FC<Props> = (props) => {
  const dispatch = useAppDispatch();

  const { t } = useTranslation();

  const { children, onLoad, withVideo, className, setImage } = props;
  const fileInputRef = useRef<HTMLInputElement>(null);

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

          onLoad('video', files[0]);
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
    <>
      <button className={cn(b().toString(), className)} onClick={onTargetClick}>
        {children}
      </button>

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
    </>
  );
};
