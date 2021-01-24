import React from 'react';
import classNames from 'classnames';
import { Container } from 'reactstrap';
import { Header } from 'components/header';
import { Sidemenu } from 'components/sidemenu';
import './layout.scss';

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

export const Layout = ({
  sidemenu = null,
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
  const hasContentClassName = !!contentClassName;

  const layoutClasses = classNames(
    'layout d-flex flex-row flex-nowrap align-items-stretch mx-auto min-vh-100 min-w-0',
    className,
    {
      'is-sidemenu': isSidemenu,
      'is-submenu': isSubmenu
    }
  );

  const mainClasses = 'overflow-auto d-flex flex-column flex-fill';

  const contentClasses = classNames(
    'layout-content overflow-hidden d-flex flex-column flex-fill',
    contentClassName,
    {
      'py-1_875': !hasContentClassName,
      'align-items-center justify-content-center': center
    }
  );

  const containerClasses = 'px-1_875';

  const HeaderComponent = header;
  const SidemenuComponent = sidemenu;

  return (
    <div className={layoutClasses} {...props}>
      {isSidemenu && (sidemenu ? <SidemenuComponent /> : <Sidemenu />)}
      <main className={mainClasses} role="main">
        {isHeader && (header ? <HeaderComponent /> : <Header />)}
        <div className={contentClasses}>
          <Container className={containerClasses} fluid>
            {children}
          </Container>
        </div>
      </main>
    </div>
  );
};
