import React, { memo } from 'react';
// import cn from 'classnames';
import { Drop } from '../_components/Drop';
import { QuestionWidgetControl, QuestionWidgetDropdown } from './_components';
import { QuestionWidgetParamsType } from './_types';

// const CLASS_NAME = 'QuestionWidget';

type PropsType = {
  isEditor?: boolean;
  onChange: (params: any) => void;
  onChangeParams: (params: QuestionWidgetParamsType) => void;
  params: QuestionWidgetParamsType;
};

export const QuestionWidget = memo(
  ({ isEditor = false, params, onChange, onChangeParams }: PropsType) => {
    if (isEditor) {
      return (
        <Drop
          control={<QuestionWidgetControl params={params} onChange={onChange} />}
          dropdown={<QuestionWidgetDropdown params={params} onChange={onChangeParams} />}
        />
      );
    }

    return <QuestionWidgetControl isReadOnly params={params} />;
  }
);

QuestionWidget.displayName = 'QuestionWidget';
