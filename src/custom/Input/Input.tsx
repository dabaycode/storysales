import React from 'react';
import cn from 'classnames';
import './Input.scss';

type PropsType = {
  value: string;
  isReadOnly: boolean;
  onChange: (params: any) => void;
  [key: string]: any;
};

const CLASS_NAME = 'Input';

export const Input = ({ value, isReadOnly, onChange }: PropsType) => (
  <div className={cn(CLASS_NAME)} />
);
