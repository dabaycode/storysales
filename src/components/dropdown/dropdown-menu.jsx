import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { DropdownMenu } from 'reactstrap';

export const colors = {
  WHITE: 'white',
  BLACK: 'black',
}

const DropdownMenuComponent = ({ className, children, color, ...props }) => {
  const menuClasses = classNames('opacity-100', className, {
    'bg-black': color === colors.BLACK,
    'bg-white': color === colors.WHITE,
  })

  return (
    <DropdownMenu className={menuClasses} {...props}>
      {children}
    </DropdownMenu>
  );
};

DropdownMenuComponent.propTypes = {
  className: PropTypes.string,
  color: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

DropdownMenuComponent.defaultProps = {
  className: '',
  color: 'white',
};

export default DropdownMenuComponent;
