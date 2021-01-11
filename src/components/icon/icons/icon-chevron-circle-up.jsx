import React from "react"
import PropTypes from "prop-types"

const IconChevronCircleUp = ({ className }) => (
  <svg
    width={18}
    height={18}
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <circle cx={9} cy={9} r={8.5} stroke="#fff" />
    <path
      d="M12 10L9 7l-3 3"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

IconChevronCircleUp.propTypes = {
  className: PropTypes.string,
};

IconChevronCircleUp.defaultProps = {
  className: '',
};

export default IconChevronCircleUp
