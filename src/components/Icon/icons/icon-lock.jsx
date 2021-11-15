import React from 'react';
import PropTypes from 'prop-types';

const IconLock = ({ className }) => (
  <svg
    className={className}
    fill="none"
    height="13"
    viewBox="0 0 9 13"
    width="9"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g opacity="0.3">
      <path
        d="M0 7C0 6.44772 0.447715 6 1 6H8C8.55229 6 9 6.44772 9 7V11C9 11.5523 8.55229 12 8 12H1C0.447715 12 0 11.5523 0 11V7Z"
        fill="white"
      />
      <path
        d="M1.5 8V4.5C1.5 2.84315 2.84315 1.5 4.5 1.5V1.5C6.15685 1.5 7.5 2.84315 7.5 4.5V8"
        stroke="white"
      />
    </g>
  </svg>
);

IconLock.propTypes = {
  className: PropTypes.string
};

IconLock.defaultProps = {
  className: ''
};

export default IconLock;
