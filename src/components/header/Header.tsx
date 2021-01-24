import React from 'react';
import classNames from 'classnames';
import { Navbar, NavbarBrand } from 'reactstrap';
import './Header.scss';
import { Logo } from 'components/logo/logo';

type PropsType = {
  className?: string;
  children?: Array<React.ReactNode> | React.ReactNode;
  [key: string]: any;
};

export const Header = ({ className = '', children = null, ...props }: PropsType) => {
  const headerClasses = classNames('header flex-nowrap py-0 px-1_875 fixed-top', className);

  return (
    <div className="header-container">
      <Navbar className={headerClasses} color="black" dark {...props}>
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
