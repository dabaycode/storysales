import React, { useState } from 'react';
import { Dropdown, DropdownMenu, DropdownItem, DropdownToggle } from 'components/dropdown/index';

export const InvationActionsDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
      <DropdownToggle color="link" iconName="more" onClick={toggleDropdown} onlyIcon text="More" />
      <DropdownMenu right>
        <DropdownItem iconName="refresh" text="Resend invation" />
        <DropdownItem iconName="delete" text="Revoke invation" warning />
      </DropdownMenu>
    </Dropdown>
  );
};
