import React from "react"
import PropTypes from "prop-types"

const IconAlignLeft = ({ className }) => (
  <svg
    width={34}
    height={34}
    viewBox="0 0 34 34"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M21.444 15H9M25 11H9M25 19H9M21.444 23H9"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

IconAlignLeft.propTypes = {
  className: PropTypes.string,
};

IconAlignLeft.defaultProps = {
  className: '',
};

export default IconAlignLeft
