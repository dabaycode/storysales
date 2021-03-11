import React from 'react';
import cn from 'classnames';
import './SelectDropdown.scss';
import { SelectOptionType } from '../../_types';
import { SelectDropdownItem } from './SelectDropdownItem';

type PropsType = {
  fieldName: string;
  selectedId?: string;
  options: Array<SelectOptionType | string>;
  onChange: (params: any) => void;
};

const CLASS_NAME = 'SelectDropdown';

export const SelectDropdown = ({ fieldName, selectedId = '', options, onChange }: PropsType) => (
  <div className={cn(CLASS_NAME)}>
    {options.map((option: SelectOptionType | string) => (
      <SelectDropdownItem
        fieldName={fieldName}
        key={typeof option === 'string' ? option : option.id}
        option={option}
        selectedId={selectedId}
        onChange={onChange}
      />
    ))}
  </div>
);
