import React, { memo, SyntheticEvent, useCallback, useMemo } from 'react';
import classNames from 'classnames/bind';
import { getLocale } from '../../_utils/getLocale';
import './FreshCalendarDayView.scss';

const cn = classNames;
const CLASS_NAME = 'FreshCalendarDayView';

type PropsType = {
  day: Date;
  disabled: boolean;
  onClick: any;
  index: number;
  length: number;
  value: any;
  type: 'single' | 'range';
};

export const FreshCalendarDayView = memo(
  ({ day, disabled, onClick, index, length, value, type }: PropsType) => {
    const isNow = useMemo(() => day.getTime() === new Date().getTime(), [day]);

    const handleSelect = useCallback(
      (event: SyntheticEvent<HTMLButtonElement>) => {
        onClick({ event, value: day });
      },
      [day, onClick]
    );

    return (
      <button
        className={cn(`${CLASS_NAME}`, {
          [`${CLASS_NAME}--now`]: isNow,
          [`${CLASS_NAME}_select`]:
            type === 'single'
              ? getLocale(value) === getLocale(day)
              : value.from <= day && value.to >= day,
          [`${CLASS_NAME}--firstup`]:
            index === 0 || (day.getDate() >= 2 && day.getDate() < 8 && day.getDay() === 1),
          [`${CLASS_NAME}--lastup`]: day.getDay() === 0 && index < 7,
          [`${CLASS_NAME}--lastdown`]:
            day.getDate() === length || (day.getDate() > 24 && day.getDay() === 0),
          [`${CLASS_NAME}--firstdown`]:
            (day.getDate() === length && day.getDay() === 1) ||
            (day.getDate() > 24 && day.getDay() === 1)
        })}
        disabled={disabled}
        type="button"
        value={`${day}`}
        onClick={handleSelect}
      >
        {day.getDate()}
      </button>
    );
  }
);
