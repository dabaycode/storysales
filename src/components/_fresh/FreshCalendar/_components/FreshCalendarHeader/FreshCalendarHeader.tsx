import React, { memo } from 'react';
import classNames from 'classnames/bind';
import { IconSliderArrow } from '@components';
import { IconArrow } from './_components';
import './FreshCalendarHeader.scss';

const CLASS_NAME = 'FreshCalendarHeader';
const cn = classNames;

type PropsType = {
  month: string;
  onPrevMonth: () => void;
  onNextMonth: () => void;
};

export const FreshCalendarHeader = memo(({ month, onPrevMonth, onNextMonth }: PropsType) => (
  <div className={cn(`${CLASS_NAME}`)}>
    <button className={cn(`${CLASS_NAME}__icon`)} type="button" onClick={onPrevMonth}>
      <IconSliderArrow className={cn(`${CLASS_NAME}__arrow`)} />
    </button>

    <span className={cn(`${CLASS_NAME}__month-name`)}>{month}</span>

    <button className={cn(`${CLASS_NAME}__icon`)} type="button" onClick={onNextMonth}>
      <IconSliderArrow className={cn(`${CLASS_NAME}__arrow`, `${CLASS_NAME}__arrow_next`)} />
    </button>
  </div>
));
