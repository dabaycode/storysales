import React, { useState } from 'react';
import { Dropdown, DropdownMenu, DropdownItem, DropdownToggle } from 'components/dropdown/index';

export const FontDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
      <DropdownToggle
        color="black"
        iconName="caret"
        iconPosition="right"
        onClick={toggleDropdown}
        size="xs"
        text="Roboto"
      />
      <DropdownMenu color="black">
        <DropdownItem text="Roboto" />
      </DropdownMenu>
    </Dropdown>
  );
};
