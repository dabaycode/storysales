import React from "react"
import PropTypes from "prop-types"

const IconChevronLeft = ({ className }) => (
  <svg
    width={14}
    height={14}
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M10 12L5 7l5-5"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

IconChevronLeft.propTypes = {
  className: PropTypes.string,
};

IconChevronLeft.defaultProps = {
  className: '',
};

export default IconChevronLeft
