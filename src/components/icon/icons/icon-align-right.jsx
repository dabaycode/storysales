import React from 'react';
import PropTypes from 'prop-types';

const IconAlignRight = ({ className }) => (
  <svg
    className={className}
    fill="none"
    height={34}
    viewBox="0 0 34 34"
    width={34}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M25 15H12.556M25 11H9M25 19H9M25 23H12.556"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.6}
    />
  </svg>
);

IconAlignRight.propTypes = {
  className: PropTypes.string
};

IconAlignRight.defaultProps = {
  className: ''
};

export default IconAlignRight;
