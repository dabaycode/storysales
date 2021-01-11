import React, { useState } from 'react';
import { Dropdown, DropdownMenu, DropdownItem, DropdownToggle } from 'components/dropdown/index';

const InvationActionsDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
      <DropdownToggle color="link" iconName="more" onlyIcon text="More" onClick={toggleDropdown} />
      <DropdownMenu right>
        <DropdownItem iconName="refresh" text="Resend invation" />
        <DropdownItem iconName="delete" text="Revoke invation" warning />
      </DropdownMenu>
    </Dropdown>
  );
};

export default InvationActionsDropdown;
