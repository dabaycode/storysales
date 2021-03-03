import React from 'react';
import PropTypes from 'prop-types';

const IconCopy = ({ className }) => (
  <svg
    className={className}
    height={16}
    viewBox="0 0 16 16"
    width={16}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      clipRule="evenodd"
      d="M4.5 1A2.5 2.5 0 002 3.5v8h1v-8A1.5 1.5 0 014.5 2h7V1h-7zM6 3a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V5a2 2 0 00-2-2H6z"
      fillRule="evenodd"
    />
  </svg>
);

IconCopy.propTypes = {
  className: PropTypes.string
};

IconCopy.defaultProps = {
  className: ''
};

export default IconCopy;
