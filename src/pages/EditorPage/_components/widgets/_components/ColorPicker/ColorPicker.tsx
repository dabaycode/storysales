import React, { memo, useCallback, useMemo } from 'react';
import cn from 'classnames';
import { SketchPicker } from 'react-color';
// import { Button } from '@components';
import './ColorPicker.scss';
import { Drop } from '@custom';

const CLASS_NAME = 'ColorPicker';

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
    const handleChangeColor = useCallback(
      (colorParams) => onChange({ fieldName, value: colorParams.hex }),
      [fieldName, onChange]
    );

    const colorButton = useMemo(
      () => (
        <button className={cn(`${CLASS_NAME}__button`, buttonClassName)} type="button">
          <span className={cn(`${CLASS_NAME}__color`)} style={{ background: color }} />
          {color}
        </button>
      ),
      [buttonClassName, color]
    );

    return (
      <Drop control={colorButton}>
        <div className="ColorPicker__dropdown">
          <SketchPicker
            color={color}
            styles={{
              default: {
                picker: {
                  background: 'none',
                  width: '214px',
                  padding: 0,
                  border: 'none',
                  boxShadow: 'none'
                },
                saturation: {
                  borderRadius: '3px',
                  marginBottom: '12px'
                },
                activeColor: {
                  display: 'none'
                },
                color: {
                  display: 'none'
                },
                hue: {
                  height: '12px',
                  marginBottom: '10px',
                  borderRadius: '50px',
                  border: '1px solid rgba(0, 0, 0, 0.1)'
                },
                alpha: {
                  height: '12px',
                  borderRadius: '50px',
                  border: '1px solid rgba(0, 0, 0, 0.1)'
                },
                sliders: {
                  padding: 0,
                  marginBottom: '10px'
                },
                controls: {
                  background: 'none'
                }
              }
            }}
            onChangeComplete={handleChangeColor}
          />
        </div>
      </Drop>
    );
  }
);
