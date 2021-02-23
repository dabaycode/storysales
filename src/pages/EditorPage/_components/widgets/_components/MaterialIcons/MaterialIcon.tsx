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

type PropsType = {
  isSelected: boolean;
  value: string;
  onClick: ({ value: string }) => void;
};

export const MaterialIcon = memo(({ value, isSelected, onClick }: PropsType) => {
  const Icon = useMemo(() => materialIcons[value], [value]);

  const handleSelect = useCallback(() => {
    onClick({ value });
  }, [value, onClick]);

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
});
