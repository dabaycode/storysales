import React, { useCallback, useState, useEffect } from 'react';
import { DropdownToggle, Dropdown, DropdownMenu } from 'reactstrap';
import './Drop.scss';

const CLASS_NAME = 'Drop';

type PropsTypes = {
  className?: string;
  control: any;
  handleOpen?: (isOpen: boolean) => void;
  children: any;
  isRight?: boolean;
  container?: string | HTMLElement | React.RefObject<HTMLElement> | undefined;
};

export const Drop = ({
  className,
  container,
  control,
  children,
  isRight,
  handleOpen
}: PropsTypes) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = useCallback(() => setDropdownOpen(!dropdownOpen), [dropdownOpen]);

  useEffect(() => {
    if (handleOpen) {
      handleOpen(dropdownOpen);
    }
  }, [dropdownOpen, handleOpen]);

  return (
    <Dropdown
      className={`${CLASS_NAME} ${className ?? null}`}
      isOpen={dropdownOpen}
      toggle={toggleDropdown}
    >
      <DropdownToggle className={`${CLASS_NAME}__toggle`} color="transperent">
        {control}
      </DropdownToggle>
      <DropdownMenu
        className={`${CLASS_NAME}__dropdown ${isRight ? `${CLASS_NAME}__dropdown_right` : null}`}
        right={isRight}
        onClick={(e) => {
          e.stopPropagation();
          setDropdownOpen(false);
        }}
      >
        {children}
      </DropdownMenu>
    </Dropdown>
  );
};
