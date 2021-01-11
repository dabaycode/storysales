import React, { useState } from 'react';
import { Dropdown, DropdownMenu, DropdownItem, DropdownToggle } from 'components/dropdown/index';

const FontSizeDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <Dropdown toggle={toggleDropdown} isOpen={dropdownOpen}>
      <DropdownToggle onClick={toggleDropdown} iconName="caret" iconPosition="right" text="14" color="black" size="xs" />
      <DropdownMenu color="black">
        <DropdownItem text="12" />
        <DropdownItem text="14" />
        <DropdownItem text="16" />
      </DropdownMenu>
    </Dropdown>
  );
};

export default FontSizeDropdown;
