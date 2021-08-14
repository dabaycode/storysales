import React, { memo } from 'react';
import block from 'bem-cn';
import './TextWidgetControl.scss';

const b = block('TextWidgetControl');

type PropsType = {
  params: any;
  onChange(text: string): void;
};

export const TextWidgetControl = memo(({ params: { text, ...rest }, onChange }: PropsType) => {
  const handleClick = (e: any) => {
    // e.stopPropagation();
  };

  const handleChange = (e: any) => {
    onChange(e.target.value);
  };

  return (
    <div
      className={b()}
      style={{
        fontFamily: rest.fontFamily.label,
        fontSize: rest.fontSize.label,
        textAlign: rest.align,
        color: rest.color,
        opacity: rest.opacity / 100
      }}
    >
      <span
        className={b('span')}
        style={
          rest.withFill
            ? {
                backgroundColor: rest.color,
                color: 'white'
              }
            : {}
        }
      >
        {text}
      </span>
    </div>
  );
});
