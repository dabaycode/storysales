import React from 'react';

type PropsType = {
  className?: string;
};

export const LeftAlignIcon = ({ className = '' }: PropsType) => (
  <svg
    className={className}
    fill="none"
    height="14"
    viewBox="0 0 18 14"
    width="18"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M13.4444 5.00002H1"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
    />
    <path
      d="M17 1H1"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
    />
    <path
      d="M17 8.99998H1"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
    />
    <path
      d="M13.4444 13H1"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
    />
  </svg>
);
