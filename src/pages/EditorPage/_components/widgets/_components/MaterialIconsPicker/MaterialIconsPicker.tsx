import React, { memo, useCallback, useMemo } from 'react';
import cn from 'classnames';
import { Icon } from '@components';
import { Drop } from '@custom';
import { MaterialIcons } from './_components/MaterialIcons';
import { MaterialIconsPickerChangeType } from './_types';
import { MaterialIconValueType } from './_components/MaterialIcons/_types';
import { MATERIAL_ICONS } from './_constants';

import './MaterialIconsPicker.scss';

const CLASS_NAME = 'MaterialIconsPicker';

const DEFAUL_MATERIAL_ICON = {
  name: 'IconChevronCircleUp',
  MaterialIcon: MATERIAL_ICONS.IconChevronCircleUp
};

type PropsType = {
  fieldName?: string;
  value: MaterialIconValueType;
  onChange: MaterialIconsPickerChangeType;
};

export const MaterialIconsPicker = memo(
  ({
    fieldName = 'materialIconsPickerName',
    value = DEFAUL_MATERIAL_ICON,
    onChange
  }: PropsType) => {
    const { MaterialIcon } = value;

    const handleChange = useCallback((newValue) => onChange({ fieldName, value: newValue }), [
      fieldName,
      onChange
    ]);

    const colorButton = useMemo(
      () => (
        <button className={cn(`${CLASS_NAME}__button`)} type="button">
          {MaterialIcon ? <MaterialIcon /> : <Icon name="swipe-up" variant="editor" />}
        </button>
      ),
      [MaterialIcon]
    );

    const dropdownColor = useMemo(() => <MaterialIcons value={value} onChange={handleChange} />, [
      value,
      handleChange
    ]);

    return <Drop control={colorButton} dropdown={dropdownColor} isSubDrop />;
  }
);
