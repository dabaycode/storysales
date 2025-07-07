import React from 'react';

type PropsType = {
  className?: string;
};

export const IconApp = ({ className }: PropsType) => (
  <svg
    className={className}
    fill="#FD19CC"
    height="24"
    viewBox="0 0 25 24"
    width="25"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="4.70403" cy="12" r="3.20403" />
    <circle cx="12.4999" cy="12" r="3.20403" />
    <circle cx="20.2958" cy="12" r="3.20403" />
    <circle cx="8.24748" cy="4.20403" r="3.20403" />
    <circle cx="16.0434" cy="4.20403" r="3.20403" />
    <circle cx="16.0434" cy="19.796" r="3.20403" />
    <circle cx="8.24748" cy="19.796" r="3.20403" />
  </svg>
);
