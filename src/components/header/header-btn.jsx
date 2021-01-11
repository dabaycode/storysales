import React from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import Button from 'components/button/button';

const HeaderBtn = ({ className, color, children, ...props }) => {
  const headerButtonClasses = classNames('header-btn py-0 shadow-none', className)

  return (
    <Button {...props} className={headerButtonClasses} color={color} size="xs" uppercase>{children}</Button>
  );
};

HeaderBtn.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  className: PropTypes.string,
  color: PropTypes.string,
};

HeaderBtn.defaultProps = {
  children: null,
  className: '',
  color: 'dark',
};

export default HeaderBtn;
