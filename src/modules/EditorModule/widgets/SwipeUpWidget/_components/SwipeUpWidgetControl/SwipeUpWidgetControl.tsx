import React from 'react';
import block from 'bem-cn';
import { renderBackgroundStyles, renderTextBackgroundStyles } from '@modules/EditorModule/utils';
import { MaterialIcon } from '@components/MaterialIcon';
import { SwipeUpWidgetParamsType } from '../../_types';

import './SwipeUpWidgetControl.scss';

const b = block('SwipeUpWidgetControl');

type PropsType = {
  params: SwipeUpWidgetParamsType;
};

export const SwipeUpWidgetControl = ({ params }: PropsType) => (
  <div
    className={b({ gradient: params.color.type === 'gradient' })}
    style={{
      fontFamily: params.fontFamily,
      fontSize: `${params.fontSize}px`,
      fontStyle: params.fontParams.style,
      fontWeight: params.fontParams.weight,
      // @ts-ignore
      ...renderTextBackgroundStyles({ color: params.color })
    }}
  >
    <div className={b('icon')}>
      <MaterialIcon
        background={params.color}
        color={renderBackgroundStyles(params.color)}
        name={params.icon.name}
        size={params.iconSize}
      />
    </div>
    <span className={b('text')}>{params.text}</span>
  </div>
);

SwipeUpWidgetControl.displayName = 'SwipeUpWidgetControl';
