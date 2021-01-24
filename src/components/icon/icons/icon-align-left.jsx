import React from 'react';
import PropTypes from 'prop-types';

const IconAlignLeft = ({ className }) => (
  <svg
    className={className}
    fill="none"
    height={34}
    viewBox="0 0 34 34"
    width={34}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M21.444 15H9M25 11H9M25 19H9M21.444 23H9"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.6}
    />
  </svg>
);

IconAlignLeft.propTypes = {
  className: PropTypes.string
};

IconAlignLeft.defaultProps = {
  className: ''
};

export default IconAlignLeft;
