import React from 'react';

type PropsType = {
  className?: string;
};

export const SwipeUpIcon = ({ className = '' }: PropsType) => (
  <svg
    className={className}
    fill="none"
    height="18"
    viewBox="0 0 18 18"
    width="18"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="9" cy="9" r="8.5" stroke="white" />
    <path
      d="M12 10L9 7L6 10"
      stroke="white"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.2"
    />
  </svg>
);
