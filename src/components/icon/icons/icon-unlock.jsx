import React from "react"
import PropTypes from "prop-types"

const IconUnlock = ({ className }) => (
  <svg
    width={18}
    height={18}
    viewBox="0 0 18 18"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
  >
    <path
      d="M14.25 8.25H3.75a1.5 1.5 0 00-1.5 1.5V15a1.5 1.5 0 001.5 1.5h10.5a1.5 1.5 0 001.5-1.5V9.75a1.5 1.5 0 00-1.5-1.5zM5.25 8.25v-3a3.75 3.75 0 017.425-.75"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

IconUnlock.propTypes = {
  className: PropTypes.string,
};

IconUnlock.defaultProps = {
  className: '',
};

export default IconUnlock
