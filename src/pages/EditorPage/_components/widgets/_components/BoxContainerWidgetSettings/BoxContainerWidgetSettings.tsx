import React, { memo } from 'react';
import cn from 'classnames';
import './BoxContainerWidgetSettings.scss';

const CLASS_NAME = 'BoxContainerWidgetSettings';

type PropsType = {
  children: React.ReactNode;
  className?: string;
};

export const BoxContainerWidgetSettings = memo(({ children, className = '' }: PropsType) => (
  <div className={cn(`${CLASS_NAME} box-container p-1_25 bg-dark rounded my-1  ${className} `)}>
    <div className={cn('box-wrapper d-grid gap-0_75')}>{children}</div>
  </div>
));
