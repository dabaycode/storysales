import React, { memo, useMemo } from 'react';
import cn from 'classnames';
import { MaterialIcon } from './MaterialIcon';
import { MaterialIconChangeType, MaterialIconValueType } from './_types';
import './MaterialIcons.scss';
import { MATERIAL_ICONS } from '../../_constants';

const CLASS_NAME = 'MaterialIcons';

type PropsType = {
  value: MaterialIconValueType;
  onChange: MaterialIconChangeType;
};

export const MaterialIcons = memo(({ value, onChange }: PropsType) => {
  const icons = useMemo(() => Object.keys(MATERIAL_ICONS), []);

  return (
    <div className={cn(CLASS_NAME)}>
      {icons.map((key) => (
        <div className={cn(`${CLASS_NAME}__icon`)}>
          <MaterialIcon isSelected={key === value.name} key={key} name={key} onClick={onChange} />
        </div>
      ))}
    </div>
  );
});
