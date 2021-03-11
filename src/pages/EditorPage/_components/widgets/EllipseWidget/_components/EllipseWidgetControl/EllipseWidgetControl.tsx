import React, { memo } from 'react';
import cn from 'classnames';
import { EllipseWidgetParamsType } from '../../_types';
import './EllipseWidgetControl.scss';

const CLASS_NAME = 'EllipseWidgetControl';

type PropsType = {
  value?: 'confirm' | 'decline' | '';
  isReadOnly?: boolean;
  params: EllipseWidgetParamsType;
  onChange?: (params: any) => void;
};

export const EllipseWidgetControl = memo(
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

EllipseWidgetControl.displayName = 'EllipseWidgetControl';
