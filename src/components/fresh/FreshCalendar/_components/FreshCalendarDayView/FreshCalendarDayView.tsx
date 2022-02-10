import React, { SyntheticEvent, useCallback, useMemo } from 'react';
import classNames from 'classnames/bind';
import { DateTime } from 'luxon';
import './FreshCalendarDayView.scss';

const cn = classNames;
const CLASS_NAME = 'FreshCalendarDayView';

type PropsType = {
  day: number;
  disabled: boolean;
  onClick: any;
  index: number;
  length: number;
  value: any;
  type: 'single' | 'range';
};

export const FreshCalendarDayView = ({
  day,
  disabled,
  onClick,
  index,
  length,
  value,
  type
}: PropsType) => {
  const isNow = useMemo(
    () => DateTime.fromSeconds(day).toISODate() === DateTime.now().toISODate(),
    [day]
  );

  const handleSelect = useCallback(
    (event: SyntheticEvent<HTMLButtonElement>) => {
      onClick({ event, value: day });
    },
    [day, onClick]
  );

  return (
    <button
      className={cn(`${CLASS_NAME}`, {
        [`${CLASS_NAME}_now`]: isNow,
        [`${CLASS_NAME}_first`]:
          (type === 'single' &&
            !!value &&
            DateTime.fromSeconds(value).toISODate() === DateTime.fromSeconds(day).toISODate()) ||
          (type === 'range' && `${value.from}` === `${day}`),
        [`${CLASS_NAME}_last`]:
          type === 'range' && DateTime.fromSeconds(value.to).startOf('day').toSeconds() === day,
        [`${CLASS_NAME}_select`]: type === 'range' && value.from <= day && value.to >= day
      })}
      disabled={disabled}
      type="button"
      onClick={handleSelect}
    >
      {DateTime.fromSeconds(day).day}
    </button>
  );
};
