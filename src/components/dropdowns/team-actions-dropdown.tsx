import React, { useState } from 'react';
import { Dropdown, DropdownMenu, DropdownItem, DropdownToggle } from '@components/Dropdown';

export const TeamActionsDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
      <DropdownToggle color="link" iconName="more" onlyIcon text="More" onClick={toggleDropdown} />
      <DropdownMenu right>
        <DropdownItem iconName="unlock" text="Change role" />
        <DropdownItem iconName="delete" text="Revoke member" warning />
      </DropdownMenu>
    </Dropdown>
  );
};
