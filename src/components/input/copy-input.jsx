import React, { useState, createRef } from 'react';
import PropTypes from 'prop-types';
import Input from './input';

const CopyInput = ({ onlyIcon, iconPosition, ...props }) => {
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

CopyInput.propTypes = {
  onlyIcon: PropTypes.bool,
  iconPosition: PropTypes.string
};

CopyInput.defaultProps = {
  onlyIcon: false,
  iconPosition: 'right' // left right
};

export default CopyInput;
