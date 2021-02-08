import React, { useCallback, useState } from 'react';
import { Dropdown, DropdownMenu, DropdownItem, DropdownToggle } from 'components/dropdown';

type PropsTypes = {
  selected: any;
  fieldName: any;
  options: any;
  size?: any;
  onChange: any;
};

export const Select = ({
  fieldName = '',
  selected,
  size = 'xs',
  options,
  onChange
}: PropsTypes) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = useCallback(() => setDropdownOpen(!dropdownOpen), [dropdownOpen]);

  console.log('options', selected, options);

  return (
    <Dropdown isOpen={dropdownOpen} toggle={toggleDropdown}>
      <DropdownToggle
        color="black"
        iconName="caret"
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
