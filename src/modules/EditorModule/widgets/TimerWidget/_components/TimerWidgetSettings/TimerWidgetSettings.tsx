import React from 'react';
import block from 'bem-cn';
import cn from 'classnames/bind';
import { SettingsTextarea } from '@features/stories/editorSettings/components';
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

  const handleChangeText = (value: string) => {
    onChange({ ...params, text: value });
  };

  const handleChangeDate = ({ value }: any) => {
    onChange({ ...params, time: value.getTime() });
  };

  return (
    <>
      <SettingsBox.Group title="title">
        <SettingsTextarea value={params.text} onChange={handleChangeText} />
      </SettingsBox.Group>

      <SettingsBox.Group title="Finish date">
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
      </SettingsBox.Group>

      <SettingsBox.Group title="THEMES">
        <Drop control={<WidgetThemesColor color={params.color} hasDarkBackground />}>
          <WidgetThemes selectedColor={params.color} onChange={handleChangeColor} />
        </Drop>
      </SettingsBox.Group>
    </>
  );
};
