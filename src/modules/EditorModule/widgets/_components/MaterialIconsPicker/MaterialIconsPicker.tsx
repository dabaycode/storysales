import React, { memo, useCallback, useMemo } from 'react';
import cn from 'classnames';
import { RootState, useAppDispatch } from '@store';
import { storiesSlice } from '@features/stories/storiesSlice';
import { Icon, MaterialIcon, MaterialIconValueType } from '@components';
import { Drop } from '@custom';
import { MaterialIcons } from './_components/MaterialIcons';
import { MaterialIconsPickerChangeType } from './_types';

import './MaterialIconsPicker.scss';

const CLASS_NAME = 'MaterialIconsPicker';

const DEFAUL_MATERIAL_ICON = {
  name: 'IconChevronCircleUp'
};

type PropsType = {
  value: MaterialIconValueType;
  onChange: MaterialIconsPickerChangeType;
};

export const MaterialIconsPicker = memo(({ value = DEFAUL_MATERIAL_ICON, onChange }: PropsType) => {
  const handleChange = useCallback(
    (newValue) => {
      onChange(newValue);
    },
    [onChange]
  );

  const IconButton = useMemo(
    () => (
      <button className={cn(`${CLASS_NAME}__button`)} type="button">
        <MaterialIcon color="#fff" name={value.name} />
      </button>
    ),
    [value.name]
  );

  const dispatch = useAppDispatch();

  const handleDropOpen = useCallback(
    (isOpen: boolean) => {
      dispatch(storiesSlice.actions.setIsPickerOpen(isOpen));
    },
    [dispatch]
  );

  return (
    <Drop control={IconButton} handleOpen={handleDropOpen}>
      <MaterialIcons value={value} onChange={handleChange} />
    </Drop>
  );
});
