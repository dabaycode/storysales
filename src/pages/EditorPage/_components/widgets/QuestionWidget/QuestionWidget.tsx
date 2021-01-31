import React from 'react';
import classNames from 'classnames';
import { Input } from 'components/input';
import { BoxContainerWidgetSettings } from '../_components';

const CLASS_NAME = 'QuestionWidget';

export const QuestionWidget = () => (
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
);
