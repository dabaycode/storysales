import React, {useState} from 'react';
import Input from './input';

const PasswordInput = ({ ...props }) => {
  const [show, setShow] = useState(false);
  const type = show ? 'text' : 'password';

  return (
    <Input {...props} type={type} iconName="view" iconPosition="right" iconAction={() => setShow(!show)} iconActive={show} />
  );
}

export default PasswordInput;
