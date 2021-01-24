import React, { useState, createRef } from 'react';
import { Input } from './input';

type PropsType = {
  color?: string;
  onlyIcon?: boolean;
  iconPosition?: 'right' | 'left';
  [key: string]: any;
};

export const CopyInput = ({ onlyIcon = false, iconPosition = 'right', ...props }: PropsType) => {
  const [copied, setCopied] = useState(false);
  const inputRef = createRef();
  const iconText = (!onlyIcon && (copied ? 'Copied' : 'Copy')) || '';

  const copyToClipboard = (event) => {
    // inputRef.select();
    document.execCommand('copy');
    event.target.focus();
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  return (
    <Input
      {...props}
      ref={inputRef}
      iconAction={copyToClipboard}
      iconName="copy"
      iconPosition={iconPosition}
      iconText={iconText}
    />
  );
};
