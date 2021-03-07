import React from 'react';
import cn from 'classnames';
import { Header, Sidemenu } from '@components';
import './AppLayout.scss';

const CLASS_NAME = 'AppLayout';

type PropsType = {
  sidemenu?: any;
  header?: any;
  children?: Array<React.ReactNode> | React.ReactNode;
  className?: string;
  contentClassName?: string;
  center?: boolean;
  isHeader?: boolean;
  isSidemenu?: boolean;
  isSubmenu?: boolean;
  [keys: string]: any;
};

export const AppLayout = ({
  header = null,
  className = '',
  contentClassName = '',
  center = false,
  isHeader = false,
  isSidemenu = false,
  isSubmenu = false,
  children,
  ...props
}: PropsType) => {
  const HeaderComponent = header;

  return (
    <div
      className={cn(
        CLASS_NAME,
        {
          [`${CLASS_NAME}--isSidemenu`]: isSidemenu,
          [`${CLASS_NAME}--isSubmenu`]: isSubmenu
        },
        className
      )}
      {...props}
    >
      {isHeader && (
        <div className={cn(`${CLASS_NAME}__header`)}>
          {header ? <HeaderComponent /> : <Header />}
        </div>
      )}
      <main className={cn(`${CLASS_NAME}__main`)} role="main">
        {isSidemenu && (
          <div className={cn(`${CLASS_NAME}__sidebar`)}>
            <Sidemenu />
          </div>
        )}
        <div
          className={cn(`${CLASS_NAME}__content`, { [`${CLASS_NAME}__content--isCenter`]: center })}
        >
          {children}
        </div>
      </main>
    </div>
  );
};
