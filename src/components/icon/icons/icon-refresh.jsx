import React from "react"
import PropTypes from "prop-types"

const IconRefresh = ({ className }) => (
  <svg
    width={18}
    height={18}
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M17.25 3v4.5h-4.5M.75 15v-4.5h4.5"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2.632 6.75A6.75 6.75 0 0113.77 4.23l3.48 3.27m-16.5 3l3.48 3.27a6.75 6.75 0 0011.137-2.52"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

IconRefresh.propTypes = {
  className: PropTypes.string,
};

IconRefresh.defaultProps = {
  className: '',
};

export default IconRefresh
