import React, { useCallback, useState } from 'react';
import { DropdownToggle, Dropdown, DropdownMenu } from 'reactstrap';
import './Drop.scss';

const CLASS_NAME = 'Drop';

type PropsTypes = {
  control: any;
  children: any;
  isRight?: boolean;
};

export const Drop = ({ control, children, isRight }: PropsTypes) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = useCallback(() => setDropdownOpen(!dropdownOpen), [dropdownOpen]);

  return (
    <Dropdown className={CLASS_NAME} isOpen={dropdownOpen} toggle={toggleDropdown}>
      <DropdownToggle className={`${CLASS_NAME}__toggle`} color="transperent">
        {control}
      </DropdownToggle>
      <DropdownMenu className={`${CLASS_NAME}__dropdown`} right={isRight}>
        {children}
      </DropdownMenu>
    </Dropdown>
  );
};
