import React, { useState } from 'react';
import { Dropdown, DropdownMenu, DropdownItem, DropdownToggle } from '@components/Dropdown';

export const FontSizeDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
      <DropdownToggle
        color="black"
        iconName="caret"
        iconPosition="right"
        size="xs"
        text="14"
        onClick={toggleDropdown}
      />
      <DropdownMenu color="black">
        <DropdownItem text="12" />
        <DropdownItem text="14" />
        <DropdownItem text="16" />
      </DropdownMenu>
    </Dropdown>
  );
};
