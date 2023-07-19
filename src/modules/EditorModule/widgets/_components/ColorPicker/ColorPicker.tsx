import React, { useState, useEffect, useCallback } from 'react';
import block from 'bem-cn';
import { ColorChangeHandler } from 'react-color';
import hexOpacity from 'hex-opacity';
import { useAppDispatch } from '@store';
import { BackgroundBlob } from '@features/stories/types';
import { useParams } from 'react-router-dom';
import { GroupsType } from '@features';
import { useCurrentStoriesSlice } from '@features/stories/hooks';
import { useVisible } from '@hooks';
import { renderBackgroundStyles, renderColorFromRgba } from '../../../utils';
import GradientPicker from './_components/GradientPicker/GradientPicker';
import ImageLoader from './_components/ImageLoader/ImageLoader';
import { Picker } from './_components/Picker/Picker';
import './ColorPicker.scss';

const b = block('ColorPicker');

type ColorValue = { type: 'color'; value: string };
type GradientValue = { type: 'gradient'; value: string[] };
type ImageValue = { type: 'image'; value: string; fileId?: string; metadata?: any };
type VideoValue = { type: 'video'; value: string; fileId?: string; metadata?: any };

export type BackgroundType = GradientValue | ColorValue | ImageValue | VideoValue;

export type ColorPickerChangeParamsType = {
  value: BackgroundType;
};

type PropsType = {
  value: BackgroundType;
  onlyColor?: boolean;
  light?: boolean;
  withoutImage?: boolean;
  withVideo?: boolean;
  className?: string;
  onChange(value: BackgroundType | BackgroundBlob): void;
};

export const ImageIcon = ({ color }: { color?: string }) => (
  <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
    <path
      clipRule="evenodd"
      d="M12 1C5.92736 1 1.00421 5.92462 1.00421 11.9998C1.00421 13.6181 1.35354 15.1548 1.98088 16.5385L7.47532 12.5078C7.8734 12.2158 8.42501 12.2579 8.77405 12.6071L11.292 15.1259C11.6826 15.5166 12.3159 15.5166 12.7065 15.1259L16.4012 11.4299C16.7918 11.0392 17.4252 11.0392 17.8157 11.4299L22.2845 15.9002C22.7442 14.688 22.9958 13.3733 22.9958 11.9998C22.9958 5.92462 18.0726 1 12 1ZM0.00421143 11.9998C0.00421143 5.37267 5.37474 0 12 0C18.6252 0 23.9958 5.37267 23.9958 11.9998C23.9958 18.627 18.6252 23.9996 12 23.9996C5.37474 23.9996 0.00421143 18.627 0.00421143 11.9998ZM11.9995 9.44449C13.4104 9.44449 14.5542 8.30035 14.5542 6.88897C14.5542 5.4776 13.4104 4.33346 11.9995 4.33346C10.5887 4.33346 9.44493 5.4776 9.44493 6.88897C9.44493 8.30035 10.5887 9.44449 11.9995 9.44449Z"
      fill={color ?? '#AFAFAF'}
      fillRule="evenodd"
    />
  </svg>
);

export const VideoIcon = ({ color }: { color?: string }) => (
  <svg fill="none" height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
    <path
      clipRule="evenodd"
      d="M12 21V21C7.029 21 3 16.971 3 12V12C3 7.029 7.029 3 12 3V3C16.971 3 21 7.029 21 12V12C21 16.971 16.971 21 12 21Z"
      fillRule="evenodd"
      stroke={color ?? '#A49BA4'}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
    <path
      clipRule="evenodd"
      d="M11.0713 9.00375V9C11.2722 9.00045 11.469 9.0602 11.6391 9.17244L14.4959 11.0467C14.8095 11.2522 15 11.6128 15 12.0007C15 12.3887 14.8095 12.7493 14.4959 12.9548L11.6391 14.8291C11.3091 15.0456 10.8931 15.0572 10.5526 14.8594C10.2121 14.6616 10.0005 14.2855 10 13.8769V10.1283C10 9.50724 10.4796 9.00375 11.0713 9.00375Z"
      fill={color ?? '#A49BA4'}
      fillRule="evenodd"
    />
  </svg>
);

export const ColorPicker = ({
  onChange,
  value,
  onlyColor,
  light,
  withoutImage,
  withVideo,
  className
}: PropsType) => {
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
      type: 'color',
      value: hexOpacity.create(params.hex, params.rgb.a)
    });
  };

  const handleChangeGradient = (gradient: GradientValue['value']) => {
    onChange({ type: 'gradient', value: gradient });
  };

  const handleChangeImage = (image: BackgroundBlob['value']) => {
    onChange({ type: 'image', value: image });
  };

  const handleChangeVideo = (video: BackgroundBlob['value'], metadata?: any) => {
    onChange({ type: 'video', value: video, metadata });
  };

  const handleChangeFile = (fileType: 'image' | 'video', file: any, metadata?: any) => {
    switch (fileType) {
      case 'image':
        handleChangeImage(file);
        break;
      case 'video':
        handleChangeVideo(file, metadata);
        break;
    }
  };

  const renderBackgroundMiniature = useCallback(() => {
    switch (value.type) {
      case 'image':
        return 'Image';
      case 'gradient':
        return 'Gradient';
      case 'video':
        return 'Video';
      default:
        return renderColorFromRgba(value.value).toUpperCase();
    }
  }, [value]);

  return (
    <div className={`${b().toString()} ${className}`}>
      <button className={b('button', { light })} onClick={handleToggle}>
        {value.type !== 'video' && (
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
        {!onlyColor && (
          <div className={b('header')}>
            <button
              className={b('tabControl', {
                current: currentTab === 'color',
                type: 'color'
              })}
              onClick={() => setTab('color')}
            >
              .
            </button>
            <button
              className={b('tabControl', {
                current: currentTab === 'gradient',
                type: 'gradient'
              })}
              onClick={() => setTab('gradient')}
            >
              .
            </button>
            {!withoutImage && (
              <button
                className={b('tabControl', {
                  current: currentTab === 'image' || currentTab === 'video',
                  type: 'image'
                })}
                onClick={() => setTab('image')}
              >
                <ImageIcon
                  color={currentTab === 'image' || currentTab === 'video' ? '#FF00D0' : '#474764'}
                />
              </button>
            )}
          </div>
        )}
        <div className={b('tabs')}>
          <div className={b('tab', { current: currentTab === 'color' })}>
            <Picker
              color={value.type === 'color' ? value.value : '#FFFFFF'}
              type="color"
              onChange={handleChangeColor}
            />
          </div>
          <div className={b('tab', { current: currentTab === 'gradient' })}>
            <GradientPicker
              gradient={value.type === 'gradient' ? value.value : ['#FFFFFF', '#000000']}
              isOpen={currentTab === 'gradient'}
              onChange={handleChangeGradient}
            />
          </div>
          <div className={b('tab', { current: currentTab === 'image' || currentTab === 'video' })}>
            <ImageLoader
              value={value.type === 'image' ? value.value : null}
              withVideo={withVideo}
              onLoad={handleChangeFile}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
