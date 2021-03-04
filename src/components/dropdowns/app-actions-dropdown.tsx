import React, { useState } from 'react';
import { Dropdown, DropdownMenu, DropdownItem, DropdownToggle } from '@components/Dropdown';
import { AddUrlModal, AddTokenModal } from '@components/modals/index';

export const AppActionsDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  const [addUrlModal, setAddUrlModal] = useState(false);
  const toggleAddUrlModal = () => setAddUrlModal(!addUrlModal);

  const [addTokenModal, setAddTokenModal] = useState(false);
  const toggleAddTokenModal = () => setAddTokenModal(!addTokenModal);

  return (
    <>
      <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
        <DropdownToggle
          color="link"
          iconName="more"
          onlyIcon
          text="More"
          onClick={toggleDropdown}
        />
        <DropdownMenu right>
          <DropdownItem
            iconName="url"
            text="Add Url Scheme"
            onClick={toggleAddUrlModal}
            onKeyDown={toggleAddUrlModal}
          />
          <DropdownItem
            iconName="token"
            text="Add Instance token"
            onClick={toggleAddTokenModal}
            onKeyDown={toggleAddTokenModal}
          />
          <DropdownItem iconName="url" text="Delete app" warning />
        </DropdownMenu>
      </Dropdown>
      <AddUrlModal isOpen={addUrlModal} toggle={toggleAddUrlModal} />
      <AddTokenModal isOpen={addTokenModal} toggle={toggleAddTokenModal} />
    </>
  );
};
