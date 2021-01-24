import React, { useState } from 'react';
import { Dropdown, DropdownMenu, DropdownItem, DropdownToggle } from 'components/dropdown/index';

export const TeamActionsDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
      <DropdownToggle color="link" iconName="more" onClick={toggleDropdown} onlyIcon text="More" />
      <DropdownMenu right>
        <DropdownItem iconName="unlock" text="Change role" />
        <DropdownItem iconName="delete" text="Revoke member" warning />
      </DropdownMenu>
    </Dropdown>
  );
};
