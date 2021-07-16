import React, { ChangeEvent } from 'react';
import block from 'bem-cn';
import cn from 'classnames/bind';
import {
  BoxContainerWidgetSettings,
  TimerWidgetParamsType,
  WidgetThemes,
  WidgetThemesColor
} from '@pages';
import './TimerWidgetSettings.scss';
import { Drop } from '@custom';
import { Input } from '@components';
import { CalendarTime } from '../../../../../../../components/Calendar/_components/CalendarTime';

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
    onChange({ ...params, time: new Date(value).getTime() });
  };

  return (
    <BoxContainerWidgetSettings>
      <div className={b()}>
        <div className={b('col')}>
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
          <div className={b('line')}>
            <Input
              className={b('datetime').toString()}
              color="black"
              inputClassName={b('datetimeInput').toString()}
              value={new Date('18.07.2021 18:35').toLocaleString()}
              onChange={handleChangeDate}
            />
          </div>
        </div>
        <div className={b('color')}>
          <Drop control={<WidgetThemesColor color={params.color} hasDarkBackground />}>
            <WidgetThemes selectedColor={params.color} onChange={handleChangeColor} />
          </Drop>
        </div>
      </div>
    </BoxContainerWidgetSettings>
  );
};
