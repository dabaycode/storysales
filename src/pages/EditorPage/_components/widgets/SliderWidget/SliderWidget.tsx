import React, { useCallback } from 'react';
import cn from 'classnames';
import { Input } from 'components/input';
import { Button } from 'components/button';
import { BoxContainerWidgetSettings } from '../_components';
import { Slider } from './_components/Slider';
import { Drop } from '../_components/Drop';
import './SliderWidget.scss';

const CLASS_NAME = 'SliderWidget';

type PropsType = {
  color: any;
  text?: any;
  value: number | string;
  onChange: (params: number) => void;
  onChangeText: (params: any) => void;
};

export const SliderWidget = ({
  color = 'white',
  text = '',
  value,
  onChange,
  onChangeText
}: PropsType) => {
  const handleChange = useCallback((params) => onChange(params), [onChange]);
  const handleChangeText = useCallback((params) => onChangeText(params), [onChangeText]);
  return (
    <Drop
      control={
        <div
          className={cn(CLASS_NAME, {
            [`${CLASS_NAME}--${color}`]: Boolean(color)
          })}
        >
          <div className={cn(`${CLASS_NAME}__text`)}>{text}</div>
          <div className={cn(`${CLASS_NAME}__slider`)}>
            <Slider value={value} onChange={handleChange} />
          </div>
        </div>
      }
      dropdown={
        <BoxContainerWidgetSettings className="box-how">
          <Input
            className="box-textarea"
            color="black"
            rows={3}
            type="textarea"
            value="How are you?"
            onChange={handleChangeText}
          />
          <Button className="box-button1" color="black" iconName="xxx" onlyIcon />
          <Button className="box-button2" color="black" iconName="xxx" onlyIcon />
        </BoxContainerWidgetSettings>
      }
    />
  );
};
