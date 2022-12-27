import React from 'react';
import block from 'bem-cn';
import './GroupAvatar.scss';

const b = block('GroupAvatar');

interface Props {
  image: string;
  size: 'lg' | 'sm';
  isSquared?: boolean;
  current?: boolean;
}

export const GroupAvatar: React.FunctionComponent<Props> = ({
  image,
  size,
  current,
  isSquared
}) => <img alt="" className={b({ size, current, squared: isSquared })} src={image} />;
