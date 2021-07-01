import React, { memo } from 'react';
import block from 'bem-cn';
import './TextWidgetControl.scss';

const b = block('TextWidgetControl');

type PropsType = {
  params: any;
};

export const TextWidgetControl = memo(({ params: { text, ...rest } }: PropsType) => {
  const handleClick = (e: any) => {
    // e.stopPropagation();
  };

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events,jsx-a11y/no-static-element-interactions
    <textarea
      className={b()}
      style={{
        fontFamily: rest.fontFamily.label,
        fontSize: rest.fontSize.label,
        textAlign: rest.align,
        color: rest.color,
        opacity: rest.opacity
      }}
      onClick={handleClick}
    >
      {text}
    </textarea>
  );
});
