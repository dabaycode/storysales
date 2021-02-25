import React, { memo, useCallback, useMemo } from 'react';
// import cn from 'classnames';
import { Button } from 'components/button';
import Icon from 'components/icon/icon';
import { Drop } from '../Drop';
import { MaterialIcons } from './_components/MaterialIcons';
import { MaterialIconsPickerChangeType } from './_types';
import { MaterialIconValueType } from './_components/MaterialIcons/_types';
import { MATERIAL_ICONS } from './_components/MaterialIcons/MaterialIcon';

// const CLASS_NAME = 'MaterialIcons';

const defaultValue = {
  name: 'ArrowCircleUpOutlineIcon',
  MaterialIcon: MATERIAL_ICONS.ArrowCircleUpOutlineIcon
};

type PropsType = {
  fieldName?: string;
  value: MaterialIconValueType;
  onChange: MaterialIconsPickerChangeType;
};

export const MaterialIconsPicker = memo(
  ({ fieldName = 'materialIconsPickerName', value = defaultValue, onChange }: PropsType) => {
    const { MaterialIcon } = value;

    const handleChange = useCallback((newValue) => onChange({ fieldName, value: newValue }), [
      fieldName,
      onChange
    ]);

    const colorButton = useMemo(
      () => (
        <Button color="black" iconName="color" size="xs" uppercase>
          {MaterialIcon ? <MaterialIcon /> : <Icon name="swipe-up" variant="editor" />}
        </Button>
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
