import React from 'react';
import cn from 'classnames';
import './SelectDropdown.scss';
import { SelectOptionType } from '../../_types';
import { SelectDropdownItem } from './SelectDropdownItem';

type PropsType = {
  fieldName: string;
  selectedId?: string;
  options: Array<SelectOptionType>;
  onChange: (params: any) => void;
};

const CLASS_NAME = 'SelectDropdown';

export const SelectDropdown = ({ fieldName, selectedId = '', options, onChange }: PropsType) => (
  <div className={cn(CLASS_NAME)}>
    {options.map((option: SelectOptionType) => (
      <SelectDropdownItem
        fieldName={fieldName}
        key={option.id}
        option={option}
        selectedId={selectedId}
        onChange={onChange}
      />
    ))}
  </div>
);
