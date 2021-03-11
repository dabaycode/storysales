import React, { memo } from 'react';
import cn from 'classnames';
import { QuestionWidgetParamsType } from '../../_types';
import './QuestionWidgetControl.scss';

const CLASS_NAME = 'QuestionWidgetControl';

type PropsType = {
  value?: 'confirm' | 'decline' | '';
  isReadOnly?: boolean;
  params: QuestionWidgetParamsType;
  onChange?: (params: any) => void;
};

export const QuestionWidgetControl = memo(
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
            className={cn(`${CLASS_NAME}__confirm`, `${CLASS_NAME}__button`, {
              [`${CLASS_NAME}__button--isActive`]: value === 'confirm'
            })}
            id="confirm"
            type="button"
            onClick={handleChange}
          >
            {confirm}
          </button>
          <button
            className={cn(`${CLASS_NAME}__decline`, `${CLASS_NAME}__button`, {
              [`${CLASS_NAME}__button--isActive`]: value === 'decline'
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

QuestionWidgetControl.displayName = 'QuestionWidgetControl';
