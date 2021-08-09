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
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events,jsx-a11y/no-static-element-interactions
    <div className={b()}>
      <textarea
        className={b('textarea')}
        style={{
          fontFamily: rest.fontFamily.label,
          fontSize: rest.fontSize.label,
          textAlign: rest.align,
          color: rest.color.value,
          opacity: rest.opacity / 100
        }}
        onBlur={handleChange}
        onClick={handleClick}
      >
        {text}
      </textarea>
    </div>
  );
});
