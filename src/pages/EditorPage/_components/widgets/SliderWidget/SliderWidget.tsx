import React from 'react';
import classNames from 'classnames';
import { Input } from 'components/input';
import { Button } from 'components/button';
import { BoxContainerWidgetSettings } from '../_components';

const CLASS_NAME = 'SliderWidget';

export const SliderWidget = () => (
  <div className={CLASS_NAME}>
    <BoxContainerWidgetSettings className="box-how">
      <Input className="box-textarea" color="black" rows={3} type="textarea" value="How are you?" />
      <Button className="box-button1" color="black" iconName="xxx" onlyIcon />
      <Button className="box-button2" color="black" iconName="xxx" onlyIcon />
    </BoxContainerWidgetSettings>
  </div>
);
