import React from 'react';
import block from 'bem-cn';
import { renderBackgroundStyles, renderTextBackgroundStyles } from '@modules/EditorModule/utils';
import './TextWidgetControl.scss';
import { TextWidgetParamsType } from '@modules/EditorModule/widgets/TextWidget/_types';

const b = block('TextWidgetControl');

type PropsType = {
  params: TextWidgetParamsType;
};

export const TextWidgetControl = (props: PropsType) => {
  const { params } = props;
  const textStyles = renderTextBackgroundStyles({ color: params.color }) as React.CSSProperties;

  return (
    <div
      className={b()}
      style={{
        opacity: params.widgetOpacity / 100
      }}
    >
      <div
        className={b('container', { gradient: params.color.type === 'gradient' })}
        style={{
          fontStyle: params.fontParams.style,
          fontWeight: params.fontParams.weight,
          fontFamily: params.fontFamily,
          fontSize: `${params.fontSize}px`,
          textAlign: params.align,
          ...textStyles
        }}
      >
        <span className={b('span')}>{params.text}</span>
      </div>

      {params.withFill ? (
        <div
          className={b('background')}
          style={{
            background: renderBackgroundStyles(params.backgroundColor)
          }}
        />
      ) : null}
    </div>
  );
};
