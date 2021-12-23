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
  type?: 'single' | 'group';
  onChange: MaterialIconsPickerChangeType;
};

export const MaterialIconsPicker = memo(
  ({ value = DEFAUL_MATERIAL_ICON, type = 'single', onChange }: PropsType) => {
    const handleChange = useCallback(
      (newValue) => {
        onChange(newValue);
      },
      [onChange]
    );

    const IconButton = useMemo(
      () => (
        <button
          className={cn(`${CLASS_NAME}__button`, `${CLASS_NAME}__button_${type}`)}
          type="button"
        >
          <MaterialIcon color="#fff" name={value.name} size={18} />
        </button>
      ),
      [value.name, type]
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
  }
);
