import React, { useCallback, useState } from 'react';
import { Dropdown, DropdownMenu, DropdownToggle } from '@components';

type PropsTypes = {
  control: any;
  children: any;
};

export const Drop = ({ control, children }: PropsTypes) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = useCallback(() => setDropdownOpen(!dropdownOpen), [dropdownOpen]);

  return (
    <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
      <DropdownToggle color="black" component={control} onClick={toggleDropdown} />
      <DropdownMenu color="black">{children}</DropdownMenu>
    </Dropdown>
  );
};
