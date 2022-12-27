import React from 'react';
import block from 'bem-cn';
import './GroupAvatar.scss';

const b = block('GroupAvatar');

interface Props {
  image: string;
  size: 'lg' | 'sm';
  isSquared?: boolean;
  current?: boolean;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export const GroupAvatar: React.FC<Props> = ({
  image,
  size,
  current,
  isSquared,
  onMouseEnter,
  onMouseLeave
}) => (
  <img
    alt=""
    className={b({ size, current, squared: isSquared })}
    src={image}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
  />
);
