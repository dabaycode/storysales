import React from 'react';
import PropTypes from 'prop-types';

const IconAlignCenter = ({ className }) => (
  <svg
    className={className}
    fill="none"
    height={34}
    viewBox="0 0 34 34"
    width={34}
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect fill="#05051D" height={34} rx={8} width={34} />
    <path
      d="M22.333 15H11.667M25 11H9M25 19H9M22.333 23H11.667"
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.6}
    />
  </svg>
);

IconAlignCenter.propTypes = {
  className: PropTypes.string
};

IconAlignCenter.defaultProps = {
  className: ''
};

export default IconAlignCenter;
