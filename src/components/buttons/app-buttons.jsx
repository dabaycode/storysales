import React, { useState } from 'react';
import { ButtonGroup } from 'reactstrap';
import { Button } from 'components/button';

const AppButtons = () => {
  const [rSelected, setRSelected] = useState(1);
  const buttonAppleColor = rSelected === 1 ? 'primary' : 'transparent';
  const buttonAndroidColor = rSelected === 2 ? 'primary' : 'transparent';

  return (
    <ButtonGroup className="py-0_125 px-0_1875 bg-black rounded w-12">
      <Button
        active={rSelected === 1}
        className="rounded"
        color={buttonAppleColor}
        iconClassName="text-white"
        iconName="apple"
        onClick={() => setRSelected(1)}
        onlyIcon
        size="sm"
        text="Apple"
      />
      <Button
        active={rSelected === 2}
        className="rounded"
        color={buttonAndroidColor}
        iconClassName="text-green"
        iconName="android"
        onClick={() => setRSelected(2)}
        onlyIcon
        size="sm"
        text="Android"
      />
    </ButtonGroup>
  );
};

export default AppButtons;
