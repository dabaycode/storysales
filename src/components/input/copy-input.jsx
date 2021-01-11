import React,  { useState, createRef } from 'react';
import PropTypes from 'prop-types';
import Input from './input';

const CopyInput = ( { onlyIcon, iconPosition, ...props }) => {
  const [copied, setCopied] = useState(false);
  const inputRef = createRef();
  const iconText = !onlyIcon && (copied ? "Copied" : "Copy") || '';

  const copyToClipboard = (event) => {
    // inputRef.select();
    document.execCommand('copy');
    event.target.focus();
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  return (
    <Input {...props} iconName="copy" ref={inputRef} iconAction={copyToClipboard} iconText={iconText} iconPosition={iconPosition} />
  );
}

CopyInput.propTypes = {
  onlyIcon: PropTypes.bool,
  iconPosition: PropTypes.string,
};

CopyInput.defaultProps = {
  onlyIcon: false,
  iconPosition: 'right', // left right
};

export default CopyInput;
