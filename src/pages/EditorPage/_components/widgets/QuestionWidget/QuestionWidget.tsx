import React, { memo } from 'react';
// import cn from 'classnames';
import { Drop } from '../_components/Drop';
import { QuestionWidgetControl, QuestionWidgetDropdown } from './_components';
import { QuestionWidgetParamsType } from './_types';

// const CLASS_NAME = 'QuestionWidget';

type PropsType = {
  value?: 'confirm' | 'decline';
  isEditor?: boolean;
  onChange: (params: any) => void;
  onChangeParams: (params: QuestionWidgetParamsType) => void;
  params: QuestionWidgetParamsType;
};

export const QuestionWidget = memo(
  ({ isEditor = false, value, params, onChange, onChangeParams }: PropsType) => {
    if (isEditor) {
      return (
        <Drop
          control={<QuestionWidgetControl params={params} value={value} onChange={onChange} />}
          dropdown={<QuestionWidgetDropdown params={params} onChange={onChangeParams} />}
        />
      );
    }

    return <QuestionWidgetControl isReadOnly params={params} />;
  }
);

QuestionWidget.displayName = 'QuestionWidget';
