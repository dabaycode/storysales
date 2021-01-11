import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Navbar, NavbarBrand } from 'reactstrap';
import Logo from 'components/logo/logo';
import './header.scss';

const Header = ({ className, children, ...props }) => {
  const headerClasses = classNames('header flex-nowrap py-0 px-1_875 fixed-top', className)

  return (
    <div className="header-container">
      <Navbar color="black" dark className={headerClasses} {...props}>
        <NavbarBrand href="/">
          <Logo />
        </NavbarBrand>
        <div className="align-items-center flex-nowrap justify-content-between flex-fill header-wrapper">
          {children}
        </div>
      </Navbar>
    </div>
  );
};

Header.propTypes = {
  className: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
};

Header.defaultProps = {
  className: '',
  children: null,
};

export default Header;
