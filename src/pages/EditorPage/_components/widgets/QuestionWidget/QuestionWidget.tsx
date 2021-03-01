import React, { memo } from 'react';
// import cn from 'classnames';
import { Drop } from '../_components/Drop';
import { QuestionWidgetDropdown } from './_components';
import { QuestionWidgetParamsType } from './_types';

// const CLASS_NAME = 'QuestionWidget';

type PropsType = {
  fontFamilies: any;
  fontSizes: any;
  isEditor?: boolean;
  onChangeParams: (params: QuestionWidgetParamsType) => void;
  params: QuestionWidgetParamsType;
};

export const QuestionWidget = memo(
  ({ isEditor = false, params, fontFamilies, fontSizes, onChangeParams }: PropsType) => {
    if (isEditor) {
      return (
        <Drop
          control={<QuestionWidgetControl params={params} />}
          dropdown={
            <QuestionWidgetDropdown
              fontFamilies={fontFamilies}
              fontSizes={fontSizes}
              params={params}
              onChange={onChangeParams}
            />
          }
        />
      );
    }

    return <QuestionWidgetControl isReadOnly params={params} />;
  }
);

QuestionWidget.displayName = 'QuestionWidget';
