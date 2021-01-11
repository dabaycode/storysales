import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Container } from 'reactstrap';
import Header from 'components/header/header';
import Sidemenu from 'components/sidemenu/sidemenu';
import './layout.scss'

const Layout = ({ className, contentClassName, sidemenu, header, isSidemenu, isSubmenu, isHeader, children, center, ...props }) => {
  const hasContentClassName = !!contentClassName;

  const layoutClasses = classNames('layout d-flex flex-row flex-nowrap align-items-stretch mx-auto min-vh-100 min-w-0', className, {
    'is-sidemenu': isSidemenu,
    'is-submenu': isSubmenu,
  })

  const mainClasses = 'overflow-auto d-flex flex-column flex-fill';

  const contentClasses = classNames('layout-content overflow-hidden d-flex flex-column flex-fill', contentClassName, {
    'py-1_875': !hasContentClassName,
    'align-items-center justify-content-center': center,
  });

  const containerClasses = 'px-1_875';

  const HeaderComponent = header;
  const SidemenuComponent = sidemenu;

  return (
    <div className={layoutClasses} {...props}>
      {isSidemenu && (sidemenu && <SidemenuComponent /> || <Sidemenu />)}
      <main className={mainClasses} role="main">
        {isHeader && (header && <HeaderComponent /> || <Header />)}
        <div className={contentClasses}>
          <Container fluid className={containerClasses}>
            {children}
          </Container>
        </div>
      </main>
    </div>
  );
};

Layout.propTypes = {
  sidemenu: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  header: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]).isRequired,
  className: PropTypes.string,
  contentClassName: PropTypes.string,
  center: PropTypes.bool,
  isHeader: PropTypes.bool,
  isSidemenu: PropTypes.bool,
  isSubmenu: PropTypes.bool,
};

Layout.defaultProps = {
  sidemenu: null,
  header: null,
  className: '',
  contentClassName: '',
  center: false,
  isHeader: false,
  isSidemenu: false,
  isSubmenu: false,
};

export default Layout;
