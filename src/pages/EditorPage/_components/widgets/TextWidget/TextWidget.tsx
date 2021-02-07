import React, { memo } from 'react';
import cn from 'classnames';
import { Drop } from '../_components/Drop';
import { TextWidgetControl, TextWidgetIcon } from './_components';
import { TextWidgetDropdown } from './_components/TextWidgetDropdown/TextWidgetDropdown';
import './TextWidget.scss';

const CLASS_NAME = 'TextWidget';

type PropsType = {
  value: string;
  isEditor?: boolean;
};

export const TextWidget = memo(({ value, isEditor = false }: PropsType) => {
  console.log('TextWidget');

  if (isEditor) {
    return <Drop control={<TextWidgetControl value={value} />} dropdown={<TextWidgetDropdown />} />;
  }

  return (
    <div className={cn(CLASS_NAME)}>
      <TextWidgetIcon className={cn(`${CLASS_NAME}__icon`)} />
    </div>
  );
});
