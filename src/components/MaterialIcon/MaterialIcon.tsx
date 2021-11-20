import React, { memo, useMemo, useCallback } from 'react';
import cn from 'classnames';
import { MATERIAL_ICONS } from './_constants';
import { MaterialIconChangeType } from './_types';
import './MaterialIcon.scss';

const CLASS_NAME = 'MaterialIcon';

type PropsType = {
  name: string;
  className?: string;
  color?: string;
  onClick?: MaterialIconChangeType;
};

export const MaterialIcon = memo(
  ({ name = 'ArrowCircleUpOutlineIcon', className, color = '#ffffff', onClick }: PropsType) => {
    const Icon = useMemo(() => MATERIAL_ICONS[name], [name]);

    const handleSelect = useCallback(() => {
      if (onClick) {
        onClick({ name });
      }
    }, [name, onClick]);

    if (Icon) {
      return (
        <span
          className={cn(`${CLASS_NAME}`, className)}
          role="button"
          tabIndex={0}
          onClick={handleSelect}
          onKeyDown={handleSelect}
        >
          <Icon color={color} />
        </span>
      );
    }

    return null;
  }
);
