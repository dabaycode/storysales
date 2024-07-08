import React, { useState, useEffect, useCallback } from 'react';
import block from 'bem-cn';
import { ColorChangeHandler } from 'react-color';
import hexOpacity from 'hex-opacity';
import { useAppDispatch } from '@store';
import { BackgroundBlob } from '@features/stories/types';
import { useParams } from 'react-router-dom';
import { GroupsType } from '@features';
import { useCurrentStoriesSlice } from '@features/stories/hooks';
import { BackgroundColorType, BackgroundFillType, MediaType } from '@storysdk/react';
import { useVisible } from '@hooks';
import { renderBackgroundStyles, renderColorFromRgba } from '../../../utils';
import GradientPicker from './_components/GradientPicker/GradientPicker';
import { Picker } from './_components/Picker/Picker';
import './ColorPicker.scss';
import MediaLoader from './_components/MediaLoader/MediaLoader';

const b = block('ColorPicker');

type ColorValue = { type: BackgroundColorType.COLOR; value: string };
type GradientValue = { type: BackgroundColorType.GRADIENT; value: string[] };
type TransparantValue = { type: BackgroundColorType.TRANSPARENT; value: string };
type ImageValue = { type: MediaType.IMAGE; value: string; fileId?: string; metadata?: any };
type VideoValue = { type: MediaType.VIDEO; value: string; fileId?: string; metadata?: any };

export type BackgroundType =
  | GradientValue
  | ColorValue
  | ImageValue
  | VideoValue
  | TransparantValue;

export type ColorPickerChangeParamsType = {
  value: BackgroundType;
};

type PropsType = {
  value: BackgroundType;
  light?: boolean;
  className?: string;
  availableTypes: BackgroundFillType[];
  onChange(value: BackgroundType | BackgroundBlob): void;
};

export const ImageIcon = ({ color }: { color?: string }) => (
  <svg fill="none" height="32" viewBox="0 0 32 32" width="32" xmlns="http://www.w3.org/2000/svg">
    <path
      clipRule="evenodd"
      d="M16.0001 1.16663C7.808 1.16663 1.16699 7.80772 1.16699 15.9999C1.16699 18.1946 1.64359 20.2779 2.49892 22.152L10.1958 16.5076C10.5938 16.2157 11.1452 16.2579 11.4942 16.6069L15.2915 20.4042C15.6821 20.7947 16.3152 20.7947 16.7057 20.4042L22.1062 15.0036C22.4968 14.6131 23.1299 14.6131 23.5205 15.0036L29.8468 21.33C30.4839 19.6758 30.8332 17.8787 30.8332 15.9999C30.8332 7.80772 24.1922 1.16663 16.0001 1.16663ZM0.166992 15.9999C0.166992 7.25545 7.25571 0.166626 16.0001 0.166626C24.7445 0.166626 31.8332 7.25545 31.8332 15.9999C31.8332 24.7444 24.7445 31.8333 16.0001 31.8333C7.25571 31.8333 0.166992 24.7444 0.166992 15.9999ZM15.9998 12.5928C17.8816 12.5928 19.4071 11.0672 19.4071 9.18536C19.4071 7.3035 17.8816 5.77795 15.9998 5.77795C14.1179 5.77795 12.5924 7.3035 12.5924 9.18536C12.5924 11.0672 14.1179 12.5928 15.9998 12.5928Z"
      fill={color ?? '#AFAFAF'}
      fillRule="evenodd"
    />
  </svg>
);

export const VideoIcon = ({ color }: { color?: string }) => (
  <svg fill="none" height="32" viewBox="0 0 32 32" width="32" xmlns="http://www.w3.org/2000/svg">
    <path
      clipRule="evenodd"
      d="M1.16699 15.9999C1.16699 7.80772 7.808 1.16663 16.0001 1.16663C24.1922 1.16663 30.8332 7.80772 30.8332 15.9999C30.8332 24.1922 24.1922 30.8333 16.0001 30.8333C7.808 30.8333 1.16699 24.1922 1.16699 15.9999ZM16.0001 0.166626C7.25571 0.166626 0.166992 7.25545 0.166992 15.9999C0.166992 24.7444 7.25571 31.8333 16.0001 31.8333C24.7445 31.8333 31.8332 24.7444 31.8332 15.9999C31.8332 7.25545 24.7445 0.166626 16.0001 0.166626ZM13.491 8.63184V8.64104C12.0379 8.64104 10.8599 9.87764 10.8599 11.4031V20.6098C10.8611 21.6132 11.3807 22.537 12.2171 23.0228C13.0534 23.5086 14.075 23.4801 14.8856 22.9483L21.9021 18.345C22.6722 17.8404 23.1401 16.9548 23.1401 16.0018C23.1401 15.0489 22.6722 14.1633 21.9021 13.6587L14.8856 9.05535C14.4678 8.7797 13.9845 8.63294 13.491 8.63184Z"
      fill={color ?? '#AFAFAF'}
      fillRule="evenodd"
    />
  </svg>
);

export const ColorPicker = ({ onChange, value, availableTypes, light, className }: PropsType) => {
  const dispatch = useAppDispatch();
  const [currentTab, setTab] = useState(value.type);

  const { ref, isVisible, setIsVisible } = useVisible(false);

  const { type } = useParams<{
    type: GroupsType;
  }>();
  const currentStoriesSlice = useCurrentStoriesSlice(type);

  useEffect(() => {
    setTab(value.type);
  }, [value.type]);

  const handleToggle = () => {
    setIsVisible(!isVisible);
  };

  useEffect(() => {
    dispatch(currentStoriesSlice.actions.setIsPickerOpen(isVisible));
  }, [isVisible, dispatch]);

  const handleChangeColor: ColorChangeHandler = (params) => {
    onChange({
      type: BackgroundColorType.COLOR,
      value: hexOpacity.create(params.hex, params.rgb.a)
    });
  };

  const handleChangeGradient = (gradient: GradientValue['value']) => {
    onChange({ type: BackgroundColorType.GRADIENT, value: gradient });
  };

  const handleChangeImage = (image: BackgroundBlob['value']) => {
    onChange({ type: MediaType.IMAGE, value: image });
  };

  const handleChangeVideo = (video: BackgroundBlob['value'], metadata?: any) => {
    onChange({ type: MediaType.VIDEO, value: video, metadata });
  };

  const handleChangeFile = (fileType: MediaType, file: any, metadata?: any) => {
    switch (fileType) {
      case MediaType.IMAGE:
        handleChangeImage(file);
        break;
      case MediaType.VIDEO:
        handleChangeVideo(file, metadata);
        break;
    }
  };

  const renderBackgroundMiniature = useCallback(() => {
    switch (value.type) {
      case MediaType.IMAGE:
        return 'Image';
      case BackgroundColorType.GRADIENT:
        return 'Gradient';
      case MediaType.VIDEO:
        return `Video ${value.metadata?.duration ? `(${Math.round(value.metadata?.duration)}s)` : ''
          }`;
      default:
        return renderColorFromRgba(value.value as string).toUpperCase();
    }
  }, [value]);

  return (
    <div className={`${b().toString()} ${className ?? ''}`}>
      <button className={b('button', { light })} onClick={handleToggle}>
        {value.type !== MediaType.VIDEO && (
          <span
            className={b('color')}
            style={{
              background: renderBackgroundStyles(value)
            }}
          />
        )}
        {renderBackgroundMiniature()}
      </button>
      <div className={b('dropdown', { open: isVisible })} ref={ref}>
        <div className={b('header')}>
          {availableTypes.includes(BackgroundColorType.COLOR) && (
            <button
              className={b('tabControl', {
                current: currentTab === BackgroundColorType.COLOR,
                type: BackgroundColorType.COLOR
              })}
              onClick={() => {
                setTab(BackgroundColorType.COLOR);
              }}
            >
              .
            </button>
          )}

          {availableTypes.includes(BackgroundColorType.GRADIENT) && (
            <button
              className={b('tabControl', {
                current: currentTab === BackgroundColorType.GRADIENT,
                type: BackgroundColorType.GRADIENT
              })}
              onClick={() => setTab(BackgroundColorType.GRADIENT)}
            >
              .
            </button>
          )}

          {availableTypes.includes(MediaType.IMAGE) && (
            <button
              className={b('tabControl', {
                current: currentTab === MediaType.IMAGE,
                type: MediaType.IMAGE
              })}
              onClick={() => setTab(MediaType.IMAGE)}
            >
              <ImageIcon color={currentTab === MediaType.IMAGE ? '#FF00D0' : '#474764'} />
            </button>
          )}

          {availableTypes.includes(MediaType.VIDEO) && (
            <button
              className={b('tabControl', {
                current: currentTab === MediaType.VIDEO,
                type: MediaType.VIDEO
              })}
              onClick={() => setTab(MediaType.VIDEO)}
            >
              <VideoIcon color={currentTab === MediaType.VIDEO ? '#FF00D0' : '#474764'} />
            </button>
          )}
        </div>

        <div className={b('tabs')}>
          <div className={b('tab', { current: currentTab === BackgroundColorType.COLOR })}>
            <Picker
              color={value.type === BackgroundColorType.COLOR ? (value.value as string) : '#FFFFFF'}
              type="color"
              onChange={handleChangeColor}
            />
          </div>
          <div className={b('tab', { current: currentTab === BackgroundColorType.GRADIENT })}>
            <GradientPicker
              gradient={
                value.type === BackgroundColorType.GRADIENT
                  ? (value.value as string[])
                  : ['#FFFFFF', '#000000']
              }
              isOpen={currentTab === BackgroundColorType.GRADIENT}
              onChange={handleChangeGradient}
            />
          </div>

          <div
            className={b('tab', {
              current: currentTab === MediaType.IMAGE
            })}
          >
            <MediaLoader
              availableTypes={[MediaType.IMAGE]}
              value={value.type === MediaType.IMAGE ? (value.value as string) : null}
              onLoad={handleChangeFile}
            />
          </div>

          <div
            className={b('tab', {
              current: currentTab === MediaType.VIDEO
            })}
          >
            <MediaLoader
              availableTypes={[MediaType.VIDEO]}
              value={null}
              onLoad={handleChangeFile}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
