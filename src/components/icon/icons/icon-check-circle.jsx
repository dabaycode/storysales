import React from "react"
import PropTypes from "prop-types"

const IconCheckCircle = ({ className }) => (
  <svg
    width={18}
    height={18}
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <circle cx={9} cy={9} r={9} fill="#44D937" />
    <path
      d="M13 6l-5.5 6L5 9.273"
      stroke="#fff"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

IconCheckCircle.propTypes = {
  className: PropTypes.string,
};

IconCheckCircle.defaultProps = {
  className: '',
};

export default IconCheckCircle
