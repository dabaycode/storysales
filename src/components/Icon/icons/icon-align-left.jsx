import React from 'react';
import PropTypes from 'prop-types';

const IconAlignLeft = ({ className }) => (
  <svg
    className={className}
    fill="none"
    height="14"
    viewBox="0 0 18 14"
    width="18"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M13.4444 5H1"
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
      d="M13.4444 13H1"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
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
