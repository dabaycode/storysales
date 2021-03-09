import React from 'react';
import cn from 'classnames';
import './SelectButton.scss';

type PropsType = {
  text?: string;
};

const CLASS_NAME = 'SelectButton';

export const SelectButton = ({ text }: PropsType) => (
  <button className={cn(CLASS_NAME)} type="button">
    {text}
  </button>
);
