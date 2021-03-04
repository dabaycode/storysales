import React from 'react';
import cn from 'classnames';
import { Input } from '@components/input';
import { Button } from '@components/button';
import Icon from '@components/icon/icon';
import { BoxContainerWidgetSettings } from '../_components';

const CLASS_NAME = 'TalkAboutWidget';

export const TalkAboutWidget = () => (
  <BoxContainerWidgetSettings className={cn('box-talk', CLASS_NAME)}>
    <Input className="box-textarea" color="black" rows={3} type="textarea" value="How are you?" />
    <span className="box-avatar w-4 h-4 object-cover rounded-circle bg-black d-flex align-items-center justify-content-center">
      <Icon className="text-white text-opacity-50" name="image" />
    </span>
    <Button className="box-button" color="black" iconName="xxx" onlyIcon />
  </BoxContainerWidgetSettings>
);
