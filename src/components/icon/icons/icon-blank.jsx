import React from "react"
import PropTypes from "prop-types"

const IconBlank = ({ className }) => (
  <svg
    width={18}
    height={18}
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect
      x={0.7}
      y={0.7}
      width={16.6}
      height={16.6}
      rx={1.3}
      strokeWidth={1.4}
    />
  </svg>
)

IconBlank.propTypes = {
  className: PropTypes.string,
};

IconBlank.defaultProps = {
  className: '',
};

export default IconBlank
