import React from "react"
import PropTypes from "prop-types"

const IconPlusBold = ({ className }) => (
  <svg
    width={18}
    height={18}
    viewBox="0 0 18 18"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect y={7.714} width={18} height={2.571} rx={1.286} />
    <rect
      x={7.714}
      y={18}
      width={18}
      height={2.571}
      rx={1.286}
      transform="rotate(-90 7.714 18)"
    />
  </svg>
)

IconPlusBold.propTypes = {
  className: PropTypes.string,
};

IconPlusBold.defaultProps = {
  className: '',
};

export default IconPlusBold
