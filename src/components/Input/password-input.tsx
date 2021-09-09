import React, { useState } from 'react';
import { OldInput } from './old-input';

export const PasswordInput = ({ ...props }) => {
  const [show, setShow] = useState(false);
  const type = show ? 'text' : 'password';

  return (
    <OldInput
      {...props}
      iconAction={() => setShow(!show)}
      iconActive={show}
      iconName="view"
      iconPosition="right"
      type={type}
    />
  );
};
