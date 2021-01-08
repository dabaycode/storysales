import React, { useState } from 'react';
import { ButtonGroup } from 'reactstrap'
import Button from 'components/button/button'

const AppButtons = () => {
  const [rSelected, setRSelected] = useState(1);
  const buttonAppleColor = rSelected === 1 ?  'primary' : 'transparent'
  const buttonAndroidColor = rSelected === 2 ? 'primary' : 'transparent'

  return (
    <ButtonGroup className="py-0_125 px-0_1875 bg-black rounded w-12">
      <Button color={buttonAppleColor} size="sm" text="Apple" iconName="apple" iconClassName="text-white" onlyIcon className="rounded" onClick={() => setRSelected(1)} active={rSelected === 1} />
      <Button color={buttonAndroidColor} size="sm" text="Android" iconName="android" iconClassName="text-green" onlyIcon className="rounded" onClick={() => setRSelected(2)} active={rSelected === 2} />
    </ButtonGroup>
  );
}

export default AppButtons;
