import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Navbar, NavbarBrand, Nav, UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem } from 'reactstrap';
import Logo from 'components/logo/logo';
import Button from 'components/button/button';

const Header = ({ className, ...props }) => {
  const headerClasses = classNames('header flex-nowrap', className)

  return (
    <Navbar color="black" dark className={headerClasses} {...props}>
      <NavbarBrand href="/">
        <Logo />
      </NavbarBrand>
      <Button className="mr-1_875" color="drk" size="xs" iconName="chevron-left" text="Back to stories" />
      <Nav className="ml-auto" navbar>
        <UncontrolledDropdown nav inNavbar>
          <DropdownToggle nav caret>
            Viktor Seraleev
          </DropdownToggle>
          <DropdownMenu right className="position-absolute">
            <DropdownItem>
              item 1
            </DropdownItem>
            <DropdownItem>
              item 2
            </DropdownItem>
            <DropdownItem divider />
            <DropdownItem>
              item
            </DropdownItem>
          </DropdownMenu>
        </UncontrolledDropdown>
      </Nav>
    </Navbar>
  );
};

Header.propTypes = {
  className: PropTypes.string,
};

Header.defaultProps = {
  className: '',
};

export default Header;
