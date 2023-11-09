import React from 'react';
import PropTypes from 'prop-types';

const IconUpgradeArrow = ({ className }) => (
  <svg
    className={className}
    fill="none"
    height="20"
    viewBox="0 0 20 20"
    width="20"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10 18C5.63973 18 2 14.3602 2 10C2 5.63973 5.63976 2 10 2C14.3603 2 18 5.63976 18 10C18 14.3603 14.3602 18 10 18ZM10 3.09402C6.19203 3.09402 3.09402 6.19203 3.09402 10C3.09402 13.808 6.19203 16.906 10 16.906C13.808 16.906 16.906 13.808 16.906 10C16.906 6.19203 13.808 3.09402 10 3.09402Z"
      fill="white"
    />
    <path
      d="M11.2163 14.0334H8.77855C8.55869 14.0334 8.23155 13.8775 8.23155 13.448L8.23151 10.62H7.28731C6.84601 10.62 6.5819 10.0867 6.85657 9.7358L9.61893 6.20743C9.84098 5.92384 10.286 5.86117 10.5212 6.18001L13.153 9.74832C13.4138 10.1019 13.1422 10.62 12.7128 10.62H11.7635L11.7634 13.4482C11.7632 13.8775 11.4361 14.0334 11.2163 14.0334Z"
      fill="white"
    />
  </svg>
);

IconUpgradeArrow.propTypes = {
  className: PropTypes.string
};

IconUpgradeArrow.defaultProps = {
  className: ''
};

export default IconUpgradeArrow;
