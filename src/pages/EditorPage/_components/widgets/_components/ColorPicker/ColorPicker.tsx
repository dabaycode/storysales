import React, { memo, useCallback, useMemo } from 'react';
import cn from 'classnames';
import { SketchPicker } from 'react-color';
import './ColorPicker.scss';
import block from 'bem-cn';
import { Drop } from '@custom';
import { renderBackgroundStyles } from '../../../../utils';
import { colorPickerStyles } from './constants/colorPickerStyles';
import GradientPicker from './_components/GradientPicker/GradientPicker';
import ImageLoader from './_components/ImageLoader/ImageLoader';

const b = block('ColorPicker');

type ColorValue = { type: 'color'; value: string };
type GradientValue = { type: 'gradient'; value: string[] };
type ImageValue = { type: 'image'; value: string };

export type BackgroundType = GradientValue | ColorValue | ImageValue;

export type ColorPickerChangeParamsType = {
  fieldName: string;
  value: BackgroundType;
};

type PropsType = {
  buttonClassName?: string;
  fieldName?: string;
  value: ColorPickerChangeParamsType['value'];
  onlyColor?: boolean;
  onChange: (params: ColorPickerChangeParamsType) => void;
};

export const ColorPicker = memo(
  ({ fieldName = 'colorPickerName', onChange, value, buttonClassName, onlyColor }: PropsType) => {
    const [currentTab, setTab] = React.useState(value.type);

    const handleChange = useCallback(
      (params) =>
        onChange({
          fieldName,
          value: { type: currentTab, value: currentTab === 'color' ? params.hex : params }
        }),
      [currentTab, fieldName, onChange]
    );

    const colorButton = useMemo(
      () => (
        <button className={cn(b('button').toString(), buttonClassName)} type="button">
          <span
            className={b('color')}
            style={{
              background: renderBackgroundStyles(value)
            }}
          />
          {/* eslint-disable-next-line no-nested-ternary */}
          {value.type === 'image' ? `Image` : value.type === 'gradient' ? `Gradient` : value.value}
        </button>
      ),
      [buttonClassName, value]
    );

    return (
      <Drop control={colorButton}>
        <div className={b('dropdown')}>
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
              <button
                className={b('tabControl', { current: currentTab === 'image', type: 'image' })}
                onClick={() => setTab('image')}
              >
                .
              </button>
            </div>
          )}
          <div className={b('tabs')}>
            <div className={b('tab', { current: currentTab === 'color' })}>
              <SketchPicker
                color={value.type === 'color' ? value.value : '#FFFFFF'}
                styles={colorPickerStyles}
                onChangeComplete={handleChange}
              />
            </div>
            <div className={b('tab', { current: currentTab === 'gradient' })}>
              <GradientPicker
                gradient={value.type === 'gradient' ? value.value : ['#FFFFFF', '#000000']}
                onChange={handleChange}
              />
            </div>
            <div className={b('tab', { current: currentTab === 'image' })}>
              <ImageLoader
                value={value.type === 'image' ? value.value : null}
                onLoad={handleChange}
              />
            </div>
          </div>
        </div>
      </Drop>
    );
  }
);
