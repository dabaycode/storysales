import React from 'react';
import block from 'bem-cn';
import './GroupAvatar.scss';

const b = block('GroupAvatar');

interface Props {
  src: string;
  size: 'lg' | 'sm';
  current?: boolean;
}

export const GroupAvatar: React.FunctionComponent<Props> = (props) => {
  const { src, size, current } = props;

  return <img alt="Group avatar" className={b({ size, current })} src={src} />;
};
