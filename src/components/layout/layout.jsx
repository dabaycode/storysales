import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Container } from 'reactstrap';

const Layout = ({ className, contentClassName, sidemenu, header, children, center, ...props }) => {
  const hasContentClassName = !!contentClassName;
  const layoutClasses = classNames('layout d-flex flex-row flex-nowrap align-items-stretch mx-auto min-vh-100 min-w-0 overflow-x-hidden', className)
  const mainClasses = 'overflow-auto d-flex flex-column flex-fill';

  const contentClasses = classNames('layout-content d-flex flex-column flex-fill', contentClassName, {
    'py-1_875': !hasContentClassName,
    'align-items-center justify-content-center': !hasContentClassName,
  });

  const containerClasses = 'px-1_875';

  return (
    <div className={layoutClasses} {...props}>
      {sidemenu}
      <main className={mainClasses} role="main">
        {header}
        <div className={contentClasses}>
          <Container className={containerClasses}>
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
    PropTypes.node
  ]),
  header: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]),
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node
  ]).isRequired,
  className: PropTypes.string,
  contentClassName: PropTypes.string,
  center: PropTypes.bool,
};

Layout.defaultProps = {
  sidemenu: null,
  header: null,
  className: '',
  contentClassName: '',
  center: false,
};

export default Layout;
