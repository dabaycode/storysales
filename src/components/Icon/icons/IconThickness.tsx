import React from 'react';

type PropsType = {
  className?: string;
};

export const IconThickness = ({ className }: PropsType) => (
  <svg
    className={className}
    fill="#A49BA4"
    height="25"
    viewBox="0 0 24 25"
    width="24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect height="4" rx="2" width="18" x="3" y="16.2941" />
    <rect height="2.5" rx="1.25" width="18" x="3" y="10.2941" />
    <rect height="1.5" rx="0.75" width="18" x="3" y="5.29413" />
  </svg>
);
