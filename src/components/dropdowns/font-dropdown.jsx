import React, { useState } from 'react';
import { Dropdown, DropdownMenu, DropdownItem, DropdownToggle } from 'components/dropdown/index';

const FontDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <Dropdown toggle={toggleDropdown} isOpen={dropdownOpen}>
      <DropdownToggle onClick={toggleDropdown} iconName="caret" iconPosition="right" text="Roboto" color="black" size="xs" />
      <DropdownMenu color="black">
        <DropdownItem text="Roboto" />
      </DropdownMenu>
    </Dropdown>
  );
};

export default FontDropdown;
