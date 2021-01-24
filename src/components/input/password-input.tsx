import React, { useState } from 'react';
import Input from './input';

const PasswordInput = ({ ...props }) => {
  const [show, setShow] = useState(false);
  const type = show ? 'text' : 'password';

  return (
    <Input
      {...props}
      iconAction={() => setShow(!show)}
      iconActive={show}
      iconName="view"
      iconPosition="right"
      type={type}
    />
  );
};

export default PasswordInput;
