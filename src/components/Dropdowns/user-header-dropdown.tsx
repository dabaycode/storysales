import React, { useState } from 'react';
import { Dropdown, DropdownMenu, DropdownItem, DropdownToggle, HeaderButton } from '@components';

export const UserHeaderDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <Dropdown inNavbar isOpen={dropdownOpen} nav toggle={toggleDropdown}>
      <DropdownToggle
        component={HeaderButton}
        iconName="caret"
        iconPosition="right"
        text="Viktor Seraleev"
        onClick={toggleDropdown}
      />
      <DropdownMenu className="position-absolute" right>
        <DropdownItem text="item 1" />
        <DropdownItem text="item 2" />
        <DropdownItem text="item 3" />
      </DropdownMenu>
    </Dropdown>
  );
};
