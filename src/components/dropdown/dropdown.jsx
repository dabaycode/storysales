import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { Dropdown } from 'reactstrap';

const DropdownComponent = ({ className, children, ...props }) => {
  const dropdownClasses = classNames('', className)

  return (
    <Dropdown className={dropdownClasses} {...props}>
      {children}
    </Dropdown>
  );
};

DropdownComponent.propTypes = {
  className: PropTypes.string,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

DropdownComponent.defaultProps = {
  className: '',
};

export default DropdownComponent;
