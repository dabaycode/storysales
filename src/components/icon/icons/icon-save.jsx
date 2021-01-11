import React from "react"
import PropTypes from "prop-types"

const IconSave = ({ className }) => (
  <svg
    width={14}
    height={14}
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M11.84 13.222H2.16A1.383 1.383 0 01.778 11.84V2.16A1.383 1.383 0 012.16.778h7.605l3.457 3.457v7.604a1.383 1.383 0 01-1.383 1.383z"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10.457 13.222v-5.53H3.543v5.53M3.543.778v3.457h5.531"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

IconSave.propTypes = {
  className: PropTypes.string,
};

IconSave.defaultProps = {
  className: '',
};

export default IconSave
