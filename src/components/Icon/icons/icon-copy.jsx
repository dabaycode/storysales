import React from 'react';
import PropTypes from 'prop-types';

const IconCopy = ({ className, color }) => (
  <svg fill="none" height="18" viewBox="0 0 18 18" width="18" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M15.4 6.60001H8.19997C7.31632 6.60001 6.59998 7.31635 6.59998 8.20001V15.4C6.59998 16.2837 7.31632 17 8.19997 17H15.4C16.2836 17 17 16.2837 17 15.4V8.20001C17 7.31635 16.2836 6.60001 15.4 6.60001Z"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.2"
    />
    <path
      d="M3.4 11.4H2.6C2.17565 11.4 1.76869 11.2314 1.46863 10.9314C1.16857 10.6313 1 10.2243 1 9.8V2.6C1 2.17565 1.16857 1.76869 1.46863 1.46863C1.76869 1.16857 2.17565 1 2.6 1H9.8C10.2243 1 10.6313 1.16857 10.9314 1.46863C11.2314 1.76869 11.4 2.17565 11.4 2.6V3.4"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.2"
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
