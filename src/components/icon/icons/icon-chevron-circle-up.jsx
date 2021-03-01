import React from 'react';
import cn from 'classnames';
import PropTypes from 'prop-types';

export const IconChevronCircleUp = ({ className }) => (
  <svg
    className={cn(className, 'stroke-current')}
    fill="none"
    height={18}
    viewBox="0 0 18 18"
    width={18}
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx={9} cy={9} r={8.5} stroke="#fff" />
    <path d="M12 10L9 7l-3 3" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} />
  </svg>
);

IconChevronCircleUp.propTypes = {
  className: PropTypes.string
};

IconChevronCircleUp.defaultProps = {
  className: ''
};
