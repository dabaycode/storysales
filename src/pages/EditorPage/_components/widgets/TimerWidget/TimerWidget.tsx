import React from 'react';
import classNames from 'classnames';
import { Input } from 'components/input';
import { Button } from 'components/button';
import { BoxContainerWidgetSettings } from '../_components';

const CLASS_NAME = 'TimerWidget';

export const TimerWidget = () => (
  <BoxContainerWidgetSettings className="box-sale">
    <Input className="box-textarea" color="black" rows={3} type="textarea" value="Swipe up" />
    <Button className="box-button" color="black" iconName="xxx" onlyIcon />
    <Input
      className="box-input"
      color="black"
      iconClassName="text-primary"
      iconName="calendar"
      iconPosition="right"
      type="text"
      value="OCT 7, 2019 15:39"
    />
  </BoxContainerWidgetSettings>
);
