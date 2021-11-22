import React from 'react';
import PropTypes from 'prop-types';

const IconAlignRight = ({ className }) => (
  <svg
    className={className}
    fill="none"
    height="14"
    viewBox="0 0 18 14"
    width="18"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M17 5H4.55554"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
    />
    <path
      d="M17 1H1"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
    />
    <path
      d="M17 9H1"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
    />
    <path
      d="M17 13H4.55554"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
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
