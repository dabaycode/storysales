import React, { memo } from 'react';
import cn from 'classnames';
import { RectangleWidgetParamsType } from '../../_types';
import './RectangleWidgetControl.scss';

const CLASS_NAME = 'RectangleWidgetControl';

type PropsType = {
  value?: 'confirm' | 'decline' | '';
  isReadOnly?: boolean;
  params: RectangleWidgetParamsType;
  onChange?: (params: any) => void;
};

export const RectangleWidgetControl = memo(
  ({
    value = '',
    isReadOnly = false,
    params: { question = '', confirm = 'yes', decline = 'no' },
    onChange
  }: PropsType) => {
    const handleChange = ({ target }: any) => {
      if (!isReadOnly && onChange) {
        onChange({ value: target.id });
      }
    };

    if (isReadOnly) {
      return (
        <div className={cn(CLASS_NAME)}>
          <div className={cn(`${CLASS_NAME}__question`)}>{question}</div>
          <div className={cn(`${CLASS_NAME}__buttons`)}>
            <div className={cn(`${CLASS_NAME}__confirm`)}>{confirm}</div>
            <div className={cn(`${CLASS_NAME}__decline`)}>{decline}</div>
          </div>
        </div>
      );
    }

    console.log(value);

    return (
      <div className={cn(CLASS_NAME)}>
        <div className={cn(`${CLASS_NAME}__question`)}>{question}</div>
        <div className={cn(`${CLASS_NAME}__buttons`)}>
          <button
            className={cn(`${CLASS_NAME}__confirm`, {
              [`${CLASS_NAME}__confirm--isActive`]: value === 'confirm'
            })}
            id="confirm"
            type="button"
            onClick={handleChange}
          >
            {confirm}
          </button>
          <button
            className={cn(`${CLASS_NAME}__decline`, {
              [`${CLASS_NAME}__decline--isActive`]: value === 'decline'
            })}
            id="decline"
            type="button"
            onClick={handleChange}
          >
            {decline}
          </button>
        </div>
      </div>
    );
  }
);

RectangleWidgetControl.displayName = 'RectangleWidgetControl';
