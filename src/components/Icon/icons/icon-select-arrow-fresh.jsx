import React from 'react';
import PropTypes from 'prop-types';

const IconSelectArrowFresh = ({ className }) => (
  <svg
    className={className}
    fill="none"
    height="20"
    stroke="#A49BA4"
    viewBox="0 0 20 20"
    width="20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5 7.5L10 12.5L15 7.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

IconSelectArrowFresh.propTypes = {
  className: PropTypes.string
};

IconSelectArrowFresh.defaultProps = {
  className: ''
};

export default IconSelectArrowFresh;
