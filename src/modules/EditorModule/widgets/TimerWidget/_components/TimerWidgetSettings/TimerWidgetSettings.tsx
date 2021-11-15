import React from 'react';
import block from 'bem-cn';
import cn from 'classnames/bind';
import { SettingsBox, TimerWidgetParamsType, WidgetThemes, WidgetThemesColor } from '@modules';
import './TimerWidgetSettings.scss';
import { Drop } from '@custom';
import { Input, Datepicker } from '@components';

const b = block('TimerWidgetSettings');

interface Props {
  params: TimerWidgetParamsType;

  onChange(params: TimerWidgetParamsType): void;
}

export const TimerWidgetSettings: React.FunctionComponent<Props> = (props) => {
  const { params, onChange } = props;

  const handleChangeColor = (color: string) => {
    onChange({ ...params, color });
  };

  const handleChangeText = ({ value }: any) => {
    onChange({ ...params, text: value });
  };

  const handleChangeDate = ({ value }: any) => {
    onChange({ ...params, time: value.getTime() });
  };

  return (
    <>
      <SettingsBox.Group title="title">
        <div className={b('line')}>
          <Input
            className={cn('box-textarea', b('text').toString())}
            color="black"
            inputClassName={b('input').toString()}
            resize="none"
            rows={3}
            type="textarea"
            value={params.text}
            onChange={handleChangeText}
          />
        </div>
      </SettingsBox.Group>

      <SettingsBox.Group title="Finish date">
        <div className={b('line')}>
          <Datepicker
            className={b('timer')}
            dropdownPosition="left"
            id="TimerWidgetSettings"
            label=""
            theme="dark"
            value={new Date(params.time)}
            withTime
            onChange={handleChangeDate}
          />
        </div>
      </SettingsBox.Group>

      <SettingsBox.Group title="THEMES">
        <div className={b('color')}>
          <Drop control={<WidgetThemesColor color={params.color} hasDarkBackground />}>
            <WidgetThemes selectedColor={params.color} onChange={handleChangeColor} />
          </Drop>
        </div>
      </SettingsBox.Group>
    </>
  );
};
