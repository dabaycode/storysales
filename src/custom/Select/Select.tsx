import React, { useMemo } from 'react';
import cn from 'classnames';
import { Drop } from '@pages';
import { SelectButton, SelectDropdown } from './_components';
import './Select.scss';

type PropsType = {
  value: any;
  onChange: (params: any) => void;
};

const CLASS_NAME = 'Select';

export const Select = ({ value: { id, label }, onChange }: PropsType) => {
  const control = useMemo(() => <SelectButton text={label} />, [label]);

  const dropdown = useMemo(() => <SelectDropdown onChange={onChange} />, [onChange]);

  return (
    <div className={cn(CLASS_NAME)}>
      <Drop control={control} dropdown={dropdown} />
    </div>
  );
};
