import React, { memo } from 'react';
// import cn from 'classnames';
import { Input } from '@components/input';
import { BoxContainerWidgetSettings } from '../../../_components';
import { QuestionWidgetParamsType } from '../../_types';
// const CLASS_NAME = 'QuestionWidgetDropdown';

type PropsType = {
  onChange: (params: QuestionWidgetParamsType) => void;
  params: QuestionWidgetParamsType;
};

export const QuestionWidgetDropdown = memo(({ params, onChange }: PropsType) => (
  <BoxContainerWidgetSettings className="box-question">
    <Input
      className="box-textarea"
      color="black"
      rows={2}
      type="textarea"
      value="Your question..."
    />
    <Input className="box-input1" color="black" type="text" value="Yes" />
    <Input className="box-input2" color="black" type="text" value="Yes" />
  </BoxContainerWidgetSettings>
));

QuestionWidgetDropdown.displayName = 'QuestionWidget';
