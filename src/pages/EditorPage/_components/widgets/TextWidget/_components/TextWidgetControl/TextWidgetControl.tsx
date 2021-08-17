import React, { memo } from 'react';
import block from 'bem-cn';
import './TextWidgetControl.scss';

const b = block('TextWidgetControl');

type PropsType = {
  params: any;
};

export const TextWidgetControl = memo((props: PropsType) => {
  const { params } = props;

  return (
    <div
      className={b()}
      style={{
        fontFamily: params.fontFamily.label,
        fontSize: params.fontSize.label,
        textAlign: params.align,
        color: params.color,
        opacity: params.opacity / 100
      }}
    >
      <span
        className={b('span')}
        style={
          params.withFill
            ? {
                backgroundColor: params.color,
                color: 'white'
              }
            : {}
        }
      >
        {params.text}
      </span>
    </div>
  );
});
