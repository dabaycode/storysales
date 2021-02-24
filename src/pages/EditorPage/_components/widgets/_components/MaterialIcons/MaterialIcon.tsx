import React, { memo, useCallback, useMemo } from 'react';
import cn from 'classnames';
import {
  ArrowCircleUpOutlineIcon,
  ArrowheadUpOutlineIcon,
  ArrowUpIcon,
  ArrowUpCircleIcon,
  ArrowUpCircleFillIcon,
  ArrowUpCircleLineIcon,
  ArrowUpFillIcon,
  ArrowUpLineIcon,
  ArrowUpOutlineIcon,
  ArrowUpsFillIcon,
  ArrowUpsLineIcon,
  ArrowUpwardOutlineIcon,
  ChevronUpOutlineIcon,
  LinkIcon,
  LinksLineIcon,
  ShareLineIcon,
  UploadOutlineIcon
} from './icons';
import { MaterialIconValueType } from './_types';

const materialIcons = {
  ArrowCircleUpOutlineIcon,
  ArrowheadUpOutlineIcon,
  ArrowUpIcon,
  ArrowUpCircleIcon,
  ArrowUpCircleFillIcon,
  ArrowUpCircleLineIcon,
  ArrowUpFillIcon,
  ArrowUpLineIcon,
  ArrowUpOutlineIcon,
  ArrowUpsFillIcon,
  ArrowUpsLineIcon,
  ArrowUpwardOutlineIcon,
  ChevronUpOutlineIcon,
  LinkIcon,
  LinksLineIcon,
  ShareLineIcon,
  UploadOutlineIcon
};

const CLASS_NAME = 'MaterialIcon';
const defaultValue = { name: 'ArrowCircleUpOutlineIcon' };

type PropsType = {
  isSelected: boolean;
  value: MaterialIconValueType;
  onClick: (params: { value: MaterialIconValueType }) => void;
};

export const MaterialIcon = memo(
  ({ value: { name } = defaultValue, isSelected, onClick }: PropsType) => {
    const Icon = useMemo(() => materialIcons[name], [name]);

    const handleSelect = useCallback(() => {
      onClick({ value: { name, Icon } });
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
