import React from 'react';
import block from 'bem-cn';
import './Typography.scss';

const b = block('Typography');

interface Props {
  tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
  styling: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'bold';
  align?: 'left' | 'center' | 'right';
  color?: 'dark' | 'light';
}

export const Typography: React.FunctionComponent<Props> = (props) => {
  const { tag, styling, align, color, children } = props;

  return React.createElement(tag, { className: b({ styling, align, color }) }, children);
};
