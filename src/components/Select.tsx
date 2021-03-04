import React, { useCallback, useState } from 'react';
import { Dropdown, DropdownMenu, DropdownItem, DropdownToggle } from '@components/Dropdown';

type PropsTypes = {
  selected: any;
  fieldName: any;
  iconName?: string;
  options: any;
  size?: any;
  onChange: any;
};

export const Select = ({
  fieldName = '',
  selected,
  size = 'xs',
  iconName = 'caret',
  options,
  onChange
}: PropsTypes) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = useCallback(() => setDropdownOpen(!dropdownOpen), [dropdownOpen]);

  return (
    <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
      <DropdownToggle
        color="black"
        iconName={iconName}
        iconPosition="right"
        size={size}
        text={selected}
        onClick={toggleDropdown}
      />
      <DropdownMenu color="black">
        {options.map((item) => {
          const handleClick = () => onChange({ fieldName, value: item });

          const isSelected = selected === item;

          return (
            <DropdownItem isSelected={isSelected} key={item} text={item} onClick={handleClick} />
          );
        })}
      </DropdownMenu>
    </Dropdown>
  );
};
