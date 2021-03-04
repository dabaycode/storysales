import React, { memo } from 'react';
import cn from 'classnames';
import Icon from '@components/icon/icon';
import './QuestionWidgetControl.scss';
import { QuestionWidgetParamsType } from '../../_types';

const CLASS_NAME = 'QuestionWidgetControl';

type PropsType = {
  isReadOnly?: boolean;
  params: QuestionWidgetParamsType;
  onChange?: (params: any) => void;
};

export const QuestionWidgetControl = memo(
  ({
    isReadOnly = false,
    params: { question = '', confirm = 'yes', decline = 'no' },
    onChange
  }: PropsType) => {
    const handleChange = () => {
      if (!isReadOnly) {
        onChange({});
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

    return (
      <div className={cn(CLASS_NAME)}>
        <div className={cn(`${CLASS_NAME}__question`)}>{question}</div>
        <div className={cn(`${CLASS_NAME}__buttons`)}>
          <button className={cn(`${CLASS_NAME}__confirm`)} type="button" onClick={handleChange}>
            {confirm}
          </button>
          <button className={cn(`${CLASS_NAME}__decline`)} type="button" onClick={handleChange}>
            {decline}
          </button>
        </div>
      </div>
    );
  }
);

QuestionWidgetControl.displayName = 'QuestionWidgetControl';
