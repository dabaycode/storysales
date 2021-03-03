import React from 'react';
import PropTypes from 'prop-types';

const IconLightning = ({ className }) => (
  <svg
    className={className}
    fill="none"
    height={18}
    viewBox="0 0 18 18"
    width={18}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9.778 1L2 10.6h7L8.222 17 16 7.4H9L9.778 1z"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.4}
    />
  </svg>
);

IconLightning.propTypes = {
  className: PropTypes.string
};

IconLightning.defaultProps = {
  className: ''
};

export default IconLightning;
