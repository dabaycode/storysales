import React from 'react';

type PropsType = {
  className?: string;
};

export const BorderRadiusIcon = ({ className = '' }: PropsType) => (
  <svg
    className={className}
    fill="none"
    height="11"
    viewBox="0 0 11 11"
    width="11"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M1 10.5V8C1 4.13401 4.13401 1 8 1H10.5" stroke="white" />
  </svg>
);
