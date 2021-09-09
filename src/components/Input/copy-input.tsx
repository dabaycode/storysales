import React, { useState, createRef } from 'react';
import { OldInput } from './old-input';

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

  const copyToClipboard = (event: any) => {
    // inputRef.select();
    document.execCommand('copy');
    event.target.focus();
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  return (
    <OldInput
      {...props}
      iconAction={copyToClipboard}
      iconName="copy"
      iconPosition={iconPosition}
      iconText={iconText}
      ref={inputRef}
    />
  );
};
