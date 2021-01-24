import React, { useState } from 'react';
import { Dropdown, DropdownMenu, DropdownItem, DropdownToggle } from 'components/dropdown/index';
import { AddUrlModal, AddTokenModal } from 'components/modals/index';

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
          onClick={toggleDropdown}
          onlyIcon
          text="More"
        />
        <DropdownMenu right>
          <DropdownItem
            iconName="url"
            onClick={toggleAddUrlModal}
            onKeyDown={toggleAddUrlModal}
            text="Add Url Scheme"
          />
          <DropdownItem
            iconName="token"
            onClick={toggleAddTokenModal}
            onKeyDown={toggleAddTokenModal}
            text="Add Instance token"
          />
          <DropdownItem iconName="url" text="Delete app" warning />
        </DropdownMenu>
      </Dropdown>
      <AddUrlModal isOpen={addUrlModal} toggle={toggleAddUrlModal} />
      <AddTokenModal isOpen={addTokenModal} toggle={toggleAddTokenModal} />
    </>
  );
};
