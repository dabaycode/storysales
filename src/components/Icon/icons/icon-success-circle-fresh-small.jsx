import React from 'react';
import PropTypes from 'prop-types';

const IconSuccessCircleFreshSmall = ({ className }) => (
  <svg
    className={className}
    fill="none"
    height="24"
    viewBox="0 0 24 24"
    width="24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      clipRule="evenodd"
      d="M12 21C7.029 21 3 16.971 3 12C3 7.029 7.029 3 12 3C16.971 3 21 7.029 21 12C21 16.971 16.971 21 12 21Z"
      fill="#00CC66"
      fillRule="evenodd"
    />
    <path
      d="M16 10L11 15L8 12"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

IconSuccessCircleFreshSmall.propTypes = {
  className: PropTypes.string
};

IconSuccessCircleFreshSmall.defaultProps = {
  className: ''
};

export default IconSuccessCircleFreshSmall;
