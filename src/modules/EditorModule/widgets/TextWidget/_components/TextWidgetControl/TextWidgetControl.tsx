import React, { memo } from 'react';
import block from 'bem-cn';
import { renderBackgroundStyles, renderTextBackgroundStyles } from '@modules/EditorModule/utils';
import './TextWidgetControl.scss';
import { TextWidgetParamsType } from '@modules/EditorModule/widgets/TextWidget/_types';

const b = block('TextWidgetControl');

type PropsType = {
  params: TextWidgetParamsType;
};

export const TextWidgetControl = memo((props: PropsType) => {
  const { params } = props;

  return (
    <div
      className={b({ gradient: params.color.type !== 'color' })}
      style={{
        opacity: params.widgetOpacity / 100,
        fontFamily: params.fontFamily,
        fontSize: `${params.fontSize}px`,
        textAlign: params.align,
        ...renderTextBackgroundStyles({ color: params.color, opacity: params.opacity })
      }}
    >
      <span
        className={b('span')}
        style={
          params.withFill
            ? {
                backgroundColor: renderBackgroundStyles(params.backgroundColor, params.opacity)
              }
            : {}
        }
      >
        {params.text}
      </span>
    </div>
  );
});
