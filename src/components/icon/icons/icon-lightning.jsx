import React from "react"
import PropTypes from "prop-types"

const IconLightning = ({ className }) => (
  <svg
    width={18}
    height={18}
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M9.778 1L2 10.6h7L8.222 17 16 7.4H9L9.778 1z"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

IconLightning.propTypes = {
  className: PropTypes.string,
};

IconLightning.defaultProps = {
  className: '',
};

export default IconLightning
