import React from "react"
import PropTypes from "prop-types"

const IconAlignCenter = ({ className }) => (
  <svg
    width={34}
    height={34}
    viewBox="0 0 34 34"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect width={34} height={34} rx={8} fill="#05051D" />
    <path
      d="M22.333 15H11.667M25 11H9M25 19H9M22.333 23H11.667"
      stroke="#fff"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

IconAlignCenter.propTypes = {
  className: PropTypes.string,
};

IconAlignCenter.defaultProps = {
  className: '',
};

export default IconAlignCenter
