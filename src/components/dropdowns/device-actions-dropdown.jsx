import React, { useState } from 'react';
import { Dropdown, DropdownMenu, DropdownItem, DropdownToggle } from 'components/dropdown/index';

const DeviceActionsDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
      <DropdownToggle color="link" iconName="more" onlyIcon text="More" onClick={toggleDropdown} />
      <DropdownMenu right>
        <DropdownItem iconName="url" text="Add Url Scheme" />
        <DropdownItem iconName="token" text="Add Instance token" />
        <DropdownItem iconName="url" text="Delete app" warning />
      </DropdownMenu>
    </Dropdown>
  );
};

export default DeviceActionsDropdown;
