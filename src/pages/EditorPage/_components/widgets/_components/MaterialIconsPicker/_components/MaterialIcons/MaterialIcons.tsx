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
import { MaterialIcon } from './MaterialIcon';
import { MaterialIconChangeType, MaterialIconValueType } from './_types';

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

const CLASS_NAME = 'MaterialIcons';

type PropsType = {
  value: MaterialIconValueType;
  onChange: MaterialIconChangeType;
};

export const MaterialIcons = memo(({ value, onChange }: PropsType) => {
  const icons = useMemo(() => Object.keys(materialIcons), []);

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
