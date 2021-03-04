import React, { memo } from 'react';
import cn from 'classnames';
import { Input } from '@components/input';
import { Button, SwitchButton } from '@components/button';
import { BoxContainerWidgetSettings, BoxLineWidgetSettings } from '../_components';

const CLASS_NAME = 'ChooseAnswerWidget';

export const ChooseAnswerWidget = memo(() => (
  <BoxContainerWidgetSettings className={cn(CLASS_NAME)}>
    <BoxLineWidgetSettings>
      <SwitchButton
        color="black"
        id="exampleCustomSwitch2"
        label="Mark Correct Answer"
        name="customSwitch"
        size="xs"
      />
    </BoxLineWidgetSettings>
    <Input color="black" rows={3} type="textarea" value="Choose answer" />
    <Input color="black" iconName="a" iconPosition="left" iconVariant="editor" value="Answer 1" />
    <Input color="black" iconName="b" iconPosition="left" iconVariant="editor" value="Answer 2" />
    <Input
      color="black"
      iconName="check"
      iconPosition="left"
      iconVariant="editor"
      value="Answer 2"
    />
    <Button color="black" iconName="add" iconVariant="editor" text="Add answer" />
  </BoxContainerWidgetSettings>
));
