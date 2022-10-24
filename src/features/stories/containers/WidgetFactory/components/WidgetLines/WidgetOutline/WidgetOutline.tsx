import React from 'react';
import { getScalableValue, WidgetPositionType } from '@features';
import block from 'bem-cn';

import './WidgetOutline.scss';

const b = block('WidgetOutline');

interface WidgetOutlineProps {
  position: WidgetPositionType;
}

export const WidgetOutline: React.FC<WidgetOutlineProps> = ({ children, position }) => {
  const lineWidth = getScalableValue(1);
  return (
    <div
      className={b()}
      style={{
        borderWidth: lineWidth
      }}
    >
      <div
        className={b('outline')}
        style={{
          width: position.origin?.width,
          height: position.origin?.height,
          top: position.origin?.y ? position.origin?.y - position.y : 0,
          left: position.origin?.x ? position.origin?.x - position.x : 0,
          borderWidth: position.rotate !== 0 ? lineWidth : undefined,
          transform: `rotate(${-position.rotate}deg)`
        }}
      >
        {children}
      </div>
    </div>
  );
};
