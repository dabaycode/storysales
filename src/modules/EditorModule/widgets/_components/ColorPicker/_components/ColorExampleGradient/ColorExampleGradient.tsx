import React, { useMemo } from 'react';
import block from 'bem-cn';
import { BorderType } from '@features/stories/types';

import './ColorExampleGradient.scss';

const b = block('ColorExampleGradient');

interface Props {
  colors: Array<string>;
  index: number;
  onClick: (param: Array<string>) => void;
}

export const ColorExampleGradient: React.FunctionComponent<Props> = (props) => {
  const { colors, index, onClick } = props;

  return (
    <div
      aria-label={colors[0]}
      className={b()}
      role="button"
      style={{
        background: `linear-gradient(${colors[0]}, ${colors[1]})`
      }}
      tabIndex={index}
      onClick={() => onClick(colors)}
      onKeyDown={() => onClick(colors)}
    />
  );
};
