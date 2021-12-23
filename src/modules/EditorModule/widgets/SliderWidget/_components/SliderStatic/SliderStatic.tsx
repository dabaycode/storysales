import React, { memo, useCallback } from 'react';
import block from 'bem-cn';
import { Emoji } from 'emoji-mart';
import { ElementSizeType } from '@features';

import './SliderStatic.scss';

type PropsType = {
  emoji: string;
  styles: {
    emoji: any;
    slider: any;
  };
};

const b = block('SliderStatic');

export const SliderStatic: React.FC<PropsType> = ({ emoji, styles }) => (
  <div className={b()} style={styles.slider}>
    <div className={b('thumb')} style={{ width: styles.emoji.width, height: styles.emoji.width }}>
      <Emoji emoji={emoji} set="apple" size={styles.emoji.width as number} />
    </div>
  </div>
);
