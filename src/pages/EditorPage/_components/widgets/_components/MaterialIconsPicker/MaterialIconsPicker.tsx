import React, { memo, useCallback, useMemo } from 'react';
// import cn from 'classnames';
import { Button } from 'components/button';
import { Drop } from '../Drop';
import { MaterialIcons } from '../MaterialIcons';

// const CLASS_NAME = 'MaterialIcons';

type PropsType = {
  fieldName?: string;
  value: string;
  onChange: ({ fieldName, value: string }) => void;
};

export const MaterialIconsPicker = memo(
  ({ fieldName = 'materialIconsPickerName', value = '#fff', onChange }: PropsType) => {
    const handleChange = useCallback((newValue) => onChange({ fieldName, value: newValue }), [
      fieldName,
      onChange
    ]);

    const colorButton = useMemo(
      () => (
        <Button color="black" iconName="color" size="xs" uppercase>
          {value}
        </Button>
      ),
      [value]
    );

    const dropdownColor = useMemo(() => <MaterialIcons value={value} onSelect={handleChange} />, [
      value,
      handleChange
    ]);

    return <Drop control={colorButton} dropdown={dropdownColor} isSubDrop />;
  }
);
