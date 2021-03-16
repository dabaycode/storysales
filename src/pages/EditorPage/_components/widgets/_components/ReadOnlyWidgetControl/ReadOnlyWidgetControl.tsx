import React, { memo } from 'react';
import cn from 'classnames';
import './ReadOnlyWidgetControl.scss';

const CLASS_NAME = 'ReadOnlyWidgetControl';

type PropsType = {
  text: string;
  isVertical?: boolean;
  icon?: any;
};

export const ReadOnlyWidgetControl = memo(
  ({ text = '', icon: CustomIcon, isVertical = false }: PropsType) => (
    <div className={cn(CLASS_NAME, { [`${CLASS_NAME}--isVertical`]: isVertical })}>
      <div
        className={cn(`${CLASS_NAME}__icon-wrapper`, {
          [`${CLASS_NAME}__icon-wrapper--isVertical`]: isVertical
        })}
      >
        <CustomIcon />
      </div>
      {text}
    </div>
  )
);

ReadOnlyWidgetControl.displayName = 'ReadOnlyWidgetControl';
