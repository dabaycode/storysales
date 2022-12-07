import React, { memo } from 'react';
import cn from 'classnames';
import { QuestionWidgetParamsType } from '../../_types';
import './QuestionWidgetControl.scss';

const CLASS_NAME = 'QuestionWidgetControl';

type PropsType = {
  params: QuestionWidgetParamsType;
};

export const QuestionWidgetControlReadOnly = memo(
  ({ params: { question = '', confirm = 'yes', decline = 'no', isTitleHidden } }: PropsType) => (
    <div className={cn(CLASS_NAME)}>
      {!isTitleHidden && <div className={cn(`${CLASS_NAME}__question`)}>{question}</div>}

      <div className={cn(`${CLASS_NAME}__buttons`)}>
        <div className={cn(`${CLASS_NAME}__confirm`)}>{confirm}</div>
        <div className={cn(`${CLASS_NAME}__decline`)}>{decline}</div>
      </div>
    </div>
  )
);

QuestionWidgetControlReadOnly.displayName = 'QuestionWidgetControlReadOnly';
