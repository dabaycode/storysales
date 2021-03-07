import React, { memo } from 'react';
import cn from 'classnames';
import './BoxLineWidgetSettings.scss';

const CLASS_NAME = 'BoxLineWidgetSettings';

type PropsType = {
  children: React.ReactNode;
  className?: string;
};

export const BoxLineWidgetSettings = memo(({ children, className = '' }: PropsType) => (
  <div className={cn(`${CLASS_NAME}  ${className}`)}>{children}</div>
));
