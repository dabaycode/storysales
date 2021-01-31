import React, { memo } from 'react';
import cn from 'classnames';
import './BoxLineWidgetSettings.scss';

const CLASS_NAME = 'BoxLineWidgetSettings';

type PropsType = {
  children: React.ReactNode;
  className?: string;
};

export const BoxLineWidgetSettings = memo(({ children, className = '' }: PropsType) => (
  <div
    className={cn(
      `${CLASS_NAME} d-grid gap-0_75 flex-nowrap grid-cols-auto justify-content-start ${className}`
    )}
  >
    {children}
  </div>
));
