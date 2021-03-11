import React, { memo } from 'react';
import { Drop } from '../_components/Drop';
import { QuestionWidgetControl, QuestionWidgetDropdown } from './_components';
import { QuestionWidgetChangeParamsType, QuestionWidgetParamsType } from './_types';

type PropsType = {
  value?: 'confirm' | 'decline';
  isEditor?: boolean;
  isStory?: boolean;
  onChange: (params: any) => void;
  onChangeParams: QuestionWidgetChangeParamsType;
  params: QuestionWidgetParamsType;
};

export const RectangleWidget = memo(
  ({ isEditor = false, isStory = false, value, params, onChange, onChangeParams }: PropsType) => {
    if (isEditor) {
      return (
        <Drop
          control={<QuestionWidgetControl params={params} value={value} />}
          dropdown={<QuestionWidgetDropdown params={params} onChange={onChangeParams} />}
        />
      );
    }

    if (isStory) {
      return <QuestionWidgetControl params={params} value={value} onChange={onChange} />;
    }

    return <QuestionWidgetControl isReadOnly params={params} />;
  }
);

RectangleWidget.displayName = 'RectangleWidget';
