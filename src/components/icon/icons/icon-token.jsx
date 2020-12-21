import React from "react"
import PropTypes from "prop-types"

const IconToken = ({ className }) => (
  <svg
    width={18}
    height={18}
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M9 16A7 7 0 109 2a7 7 0 000 14z"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9 11.1a2.1 2.1 0 100-4.2 2.1 2.1 0 000 4.2z"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

IconToken.propTypes = {
  className: PropTypes.string,
};

IconToken.defaultProps = {
  className: '',
};

export default IconToken
