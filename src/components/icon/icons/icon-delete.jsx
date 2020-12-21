import React from "react"
import PropTypes from "prop-types"

const IconDelete = ({ className }) => (
  <svg
    width={18}
    height={18}
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M3 4.8h12.6M6.5 4.8V3.4A1.4 1.4 0 017.9 2h2.8a1.4 1.4 0 011.4 1.4v1.4m2.1 0v9.8a1.4 1.4 0 01-1.4 1.4h-7a1.4 1.4 0 01-1.4-1.4V4.8h9.8zM7.9 8.3v4.2M10.7 8.3v4.2"
      strokeWidth={1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

IconDelete.propTypes = {
  className: PropTypes.string,
};

IconDelete.defaultProps = {
  className: '',
};

export default IconDelete
