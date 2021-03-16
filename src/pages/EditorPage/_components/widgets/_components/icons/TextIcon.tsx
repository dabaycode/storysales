import React from 'react';

type PropsType = {
  className?: string;
};

export const TextIcon = ({ className = '' }: PropsType) => (
  <svg
    className={className}
    fill="none"
    height="18"
    viewBox="0 0 18 18"
    width="18"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      clipRule="evenodd"
      d="M3.45652 10L6 3.5L8.54348 10H3.45652ZM2.98698 11.2L1.5 15L0.0715332 14.5286L5.07153 2.02859H6.92849L11.9285 14.5286L10.5 15L9.01302 11.2C9.00869 11.2 9.00435 11.2 9 11.2H3C2.99565 11.2 2.99131 11.2 2.98698 11.2Z"
      fill="white"
      fillRule="evenodd"
    />
    <path
      clipRule="evenodd"
      d="M18 2.2H15.6V16H18V17.2H12V16H14.4V2.2H12V1H18V2.2Z"
      fill="white"
      fillRule="evenodd"
    />
  </svg>
);
