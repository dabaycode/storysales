import React from 'react';

type PropsType = {
  color?: string;
};

export const ArrowUpsLineIcon = ({ color = '#fff' }: PropsType) => (
  <svg height="24" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 0h24v24H0z" fill="none" />
    <path d="M12 10.828l-4.95 4.95-1.414-1.414L12 8l6.364 6.364-1.414 1.414z" fill={color} />
  </svg>
);
