import React, { useMemo } from 'react';
// import cn from 'classnames';
import { Drop } from '@custom';
import { SelectButton, SelectDropdown } from './_components';
import { SelectOptionType } from './_types';
import './Select.scss';

type PropsType = {
  selected?: any;
  fieldName: string;
  placeholder?: string;
  options: Array<SelectOptionType | string>;
  onChange: (params: any) => void;
};

// const CLASS_NAME = 'Select';

export const Select = ({
  selected: { id, label } = {},
  fieldName,
  placeholder,
  options,
  onChange
}: PropsType) => {
  const control = useMemo(() => <SelectButton placeholder={placeholder} text={label} />, [
    label,
    placeholder
  ]);

  const dropdown = useMemo(
    () => (
      <SelectDropdown fieldName={fieldName} options={options} selectedId={id} onChange={onChange} />
    ),
    [id, fieldName, options, onChange]
  );

  return (
    // <div className={cn(CLASS_NAME)}>
    <Drop control={control} dropdown={dropdown} />
    // </div>
  );
};
