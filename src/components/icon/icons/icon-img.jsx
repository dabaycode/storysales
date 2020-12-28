import React from "react"
import PropTypes from "prop-types"

const IconImg = ({ className }) => (
  <svg
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <g
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.296 1.333H3.704a2.37 2.37 0 00-2.37 2.37v16.593a2.37 2.37 0 002.37 2.37h16.592a2.37 2.37 0 002.37-2.37V3.704a2.37 2.37 0 00-2.37-2.37z" />
      <path d="M7.852 9.63a1.778 1.778 0 100-3.556 1.778 1.778 0 000 3.556zM22.667 15.556L16.74 9.63 3.704 22.667" />
    </g>
  </svg>
)

IconImg.propTypes = {
  className: PropTypes.string,
};

IconImg.defaultProps = {
  className: '',
};

export default IconImg
