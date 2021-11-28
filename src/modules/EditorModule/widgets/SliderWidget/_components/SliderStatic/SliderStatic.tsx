import React, { memo, useCallback } from 'react';
import block from 'bem-cn';
import { Emoji } from 'emoji-mart';

import './SliderStatic.scss';

type PropsType = {
  emoji: string;
};

const b = block('SliderStatic');

export const SliderStatic: React.FC<PropsType> = ({ emoji }) => (
  <div className={b()}>
    <div className={b('thumb')}>
      <Emoji emoji={emoji} set="apple" size={30} />
    </div>
  </div>
);
