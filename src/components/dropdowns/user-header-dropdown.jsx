import React, { useState } from 'react';
import {Dropdown, DropdownMenu, DropdownItem, DropdownToggle} from 'components/dropdown/index';
import HeaderBtn from 'components/header/header-btn';

const UserHeaderDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <Dropdown toggle={toggleDropdown} isOpen={dropdownOpen} nav inNavbar>
      <DropdownToggle onClick={toggleDropdown} iconName="caret" iconPosition="right" text="Viktor Seraleev" component={HeaderBtn} />
      <DropdownMenu right className="position-absolute">
        <DropdownItem text="item 1" />
        <DropdownItem text="item 2" />
        <DropdownItem text="item 3" />
      </DropdownMenu>
    </Dropdown>
  );
};

export default UserHeaderDropdown;
