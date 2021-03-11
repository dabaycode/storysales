import React, { memo } from 'react';
import cn from 'classnames';
import { Icon } from '@components';
import './ReadOnlyWidgetControl.scss';

const CLASS_NAME = 'ReadOnlyWidgetControl';

type PropsType = {
  text: string;
  iconType: string;
  icon?: any;
};

export const ReadOnlyWidgetControl = memo(
  ({ text = '', iconType, icon: CustomIcon }: PropsType) => (
    <div className={cn(CLASS_NAME)}>
      <div className={cn(`${CLASS_NAME}__icon`)}>
        {CustomIcon ? <CustomIcon /> : <Icon name={iconType} variant="editor" />}
      </div>
      {text}
    </div>
  )
);

ReadOnlyWidgetControl.displayName = 'ReadOnlyWidgetControl';
