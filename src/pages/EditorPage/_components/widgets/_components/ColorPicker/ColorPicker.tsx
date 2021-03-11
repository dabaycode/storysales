import React, { memo, useCallback, useMemo } from 'react';
import cn from 'classnames';
import { SketchPicker } from 'react-color';
import { Button } from '@components';
// import './ColorPicker.scss';
import { Drop } from '../../../../../../custom/Drop';

const CLASS_NAME = 'ColorPicker';

export type ColorPickerChangeParamsType = {
  fieldName: string;
  value: string;
};

type PropsType = {
  fieldName?: string;
  color?: string;
  onChange: (params: ColorPickerChangeParamsType) => void;
};

export const ColorPicker = memo(
  ({ fieldName = 'colorPickerName', color = '#fff', onChange }: PropsType) => {
    const handleChangeColor = useCallback(
      (colorParams) => onChange({ fieldName, value: colorParams.hex }),
      [fieldName, onChange]
    );

    const colorButton = useMemo(
      () => (
        <button className={cn(`${CLASS_NAME}__button`)} type="button">
          <span className={cn(`${CLASS_NAME}__color`)} style={{ background: color }} />
          {color}
        </button>
      ),
      // () => <Button color="black" iconName="color" size="xs" text={color} uppercase />,
      [color]
    );

    const dropdownColor = useMemo(
      () => <SketchPicker color={color} onChangeComplete={handleChangeColor} />,
      [color, handleChangeColor]
    );

    return <Drop control={colorButton} dropdown={dropdownColor} isSubDrop />;
  }
);
