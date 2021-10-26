import React, { memo } from 'react';
import cn from 'classnames';
import { Input, Button } from '@components';
import { SettingsBox } from '../_components';

const CLASS_NAME = 'TimerWidget';

export const TimerWidget = memo(() => (
  <SettingsBox>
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
  </SettingsBox>
));
