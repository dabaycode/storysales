import React, { memo } from 'react';
import { Drop } from '../../../../../custom/Drop';
import {
  QuestionWidgetControl,
  QuestionWidgetControlReadOnly,
  QuestionWidgetDropdown
} from './_components';
import { QuestionWidgetChangeParamsType, QuestionWidgetParamsType } from './_types';

type PropsType = {
  value?: 'confirm' | 'decline';
  isEditor?: boolean;
  isReadOnly?: boolean;
  onChange: (params: any) => void;
  onChangeParams: QuestionWidgetChangeParamsType;
  params: QuestionWidgetParamsType;
};

export const QuestionWidget = memo(
  ({
    isEditor = false,
    isReadOnly = false,
    value,
    params,
    onChange,
    onChangeParams
  }: PropsType) => {
    if (isEditor) {
      return (
        <Drop
          control={<QuestionWidgetControl params={params} value={value} />}
          dropdown={<QuestionWidgetDropdown params={params} onChange={onChangeParams} />}
        />
      );
    }

    if (isReadOnly) {
      return <QuestionWidgetControlReadOnly params={params} />;
    }

    return <QuestionWidgetControl params={params} value={value} onChange={onChange} />;
  }
);

QuestionWidget.displayName = 'QuestionWidget';
