import React, { useState } from 'react';
import { ButtonGroup } from 'reactstrap';
import { Button } from '@components/button';

export const AppButtons = () => {
  const [isSelected, setRSelected] = useState(1);
  const buttonAppleColor = isSelected === 1 ? 'primary' : 'transparent';
  const buttonAndroidColor = isSelected === 2 ? 'primary' : 'transparent';

  return (
    <ButtonGroup className="py-0_125 px-0_1875 bg-black rounded w-12">
      <Button
        active={isSelected === 1}
        className="rounded"
        color={buttonAppleColor}
        iconClassName="text-white"
        iconName="apple"
        onlyIcon
        size="sm"
        text="Apple"
        onClick={() => setRSelected(1)}
      />
      <Button
        active={isSelected === 2}
        className="rounded"
        color={buttonAndroidColor}
        iconClassName="text-green"
        iconName="android"
        onlyIcon
        size="sm"
        text="Android"
        onClick={() => setRSelected(2)}
      />
    </ButtonGroup>
  );
};
