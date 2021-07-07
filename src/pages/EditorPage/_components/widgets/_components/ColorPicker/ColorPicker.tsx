import React, { memo, useCallback, useMemo } from 'react';
import cn from 'classnames';
import { SketchPicker, SliderPicker } from 'react-color';
// import { Button } from '@components';
import './ColorPicker.scss';
import block from 'bem-cn';
import { Drop } from '@custom';
import { colorPickerStyles } from './constants/colorPickerStyles';
import GradientPicker from './_components/GradientPicker/GradientPicker';
import ImageLoader from './_components/ImageLoader/ImageLoader';

const b = block('ColorPicker');

export type ColorPickerChangeParamsType = {
  fieldName: string;
  value: string;
};

type PropsType = {
  buttonClassName?: string;
  fieldName?: string;
  color?: string;
  onChange: (params: ColorPickerChangeParamsType) => void;
};

export const ColorPicker = memo(
  ({
    fieldName = 'colorPickerName',
    color = '#fff',
    buttonClassName = '',
    onChange
  }: PropsType) => {
    const [currentTab, setTab] = React.useState('colorPicker');

    const handleChangeColor = useCallback(
      (colorParams) => onChange({ fieldName, value: colorParams.hex }),
      [fieldName, onChange]
    );

    const handleChangeGradient = () => {};

    const handleLoadImage = () => {};

    const colorButton = useMemo(
      () => (
        <button className={cn(b('button').toString(), buttonClassName)} type="button">
          <span className={b('color')} style={{ background: color }} />
          {color}
        </button>
      ),
      [buttonClassName, color]
    );

    return (
      <Drop control={colorButton}>
        <div className={b('dropdown')}>
          <div className={b('header')}>
            <button
              className={b('tabControl', {
                current: currentTab === 'colorPicker',
                type: 'colorPicker'
              })}
              onClick={() => setTab('colorPicker')}
            >
              color
            </button>
            <button
              className={b('tabControl', { current: currentTab === 'gradient', type: 'gradient' })}
              onClick={() => setTab('gradient')}
            >
              gradient
            </button>
            <button
              className={b('tabControl', { current: currentTab === 'image', type: 'image' })}
              onClick={() => setTab('image')}
            >
              image
            </button>
          </div>
          <div className={b('tabs')}>
            <div className={b('tab', { current: currentTab === 'colorPicker' })}>
              <SketchPicker
                color={color}
                styles={colorPickerStyles}
                onChangeComplete={handleChangeColor}
              />
            </div>
            <div className={b('tab', { current: currentTab === 'gradient' })}>
              <GradientPicker gradient={[color, '#000000']} onChange={handleChangeGradient} />
            </div>
            <div className={b('tab', { current: currentTab === 'image' })}>
              <ImageLoader onLoad={handleLoadImage} />
            </div>
          </div>
        </div>
      </Drop>
    );
  }
);
