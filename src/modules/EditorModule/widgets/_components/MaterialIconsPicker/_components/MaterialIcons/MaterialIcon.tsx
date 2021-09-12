import React, { memo, useCallback, useMemo } from 'react';
import cn from 'classnames';
import { MATERIAL_ICONS } from '../../_constants';
import { MaterialIconChangeType } from './_types';
import './MaterialIcon.scss';

const CLASS_NAME = 'MaterialIcon';

type PropsType = {
  isSelected: boolean;
  name: string;
  onClick: MaterialIconChangeType;
};

export const MaterialIcon = memo(
  ({ name = 'ArrowCircleUpOutlineIcon', isSelected, onClick }: PropsType) => {
    const Icon = useMemo(() => MATERIAL_ICONS[name], [name]);

    const handleSelect = useCallback(() => {
      onClick({ name, MaterialIcon: Icon });
    }, [name, Icon, onClick]);

    return (
      <button
        className={cn(`${CLASS_NAME}`, {
          [`${CLASS_NAME}--isSelected`]: isSelected
        })}
        type="button"
        onClick={handleSelect}
      >
        <Icon />
      </button>
    );
  }
);
