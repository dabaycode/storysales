import React from "react"
import PropTypes from "prop-types"

const IconFlagRu = ({ className }) => (
  <svg
    width={18}
    height={18}
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <g clipPath="url(#prefix__clip0)">
      <path d="M18 3H0v12.857h18V3z" fill="url(#prefix__paint0_linear)" />
      <path
        d="M18 7.286H0v4.285h18V7.286z"
        fill="url(#prefix__paint1_linear)"
      />
      <path
        d="M18 11.571H0v4.286h18v-4.286z"
        fill="url(#prefix__paint2_linear)"
      />
      <path d="M18 3H0v4.286h18V3z" fill="url(#prefix__paint3_linear)" />
    </g>
    <defs>
      <linearGradient
        id="prefix__paint0_linear"
        x1={9}
        y1={3}
        x2={9}
        y2={15.857}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#fff" />
        <stop offset={1} stopColor="#F0F0F0" />
      </linearGradient>
      <linearGradient
        id="prefix__paint1_linear"
        x1={9}
        y1={7.286}
        x2={9}
        y2={11.571}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#0C47B7" />
        <stop offset={1} stopColor="#073DA4" />
      </linearGradient>
      <linearGradient
        id="prefix__paint2_linear"
        x1={9}
        y1={11.571}
        x2={9}
        y2={15.857}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#E53B35" />
        <stop offset={1} stopColor="#D32E28" />
      </linearGradient>
      <linearGradient
        id="prefix__paint3_linear"
        x1={9}
        y1={3}
        x2={9}
        y2={7.286}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#fff" />
        <stop offset={1} stopColor="#F0F0F0" />
      </linearGradient>
      <clipPath id="prefix__clip0">
        <path fill="#fff" transform="translate(0 3)" d="M0 0h18v12.857H0z" />
      </clipPath>
    </defs>
  </svg>
)

IconFlagRu.propTypes = {
  className: PropTypes.string,
};

IconFlagRu.defaultProps = {
  className: '',
};

export default IconFlagRu
