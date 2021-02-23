import React, { memo, useMemo } from 'react';
import { ArrowCircleUpOutlineIcon } from './ArrowCircleUpOutlineIcon';
import { ArrowheadUpOutlineIcon } from './ArrowheadUpOutlineIcon';
import { ArrowUpIcon } from './ArrowUpIcon';
import { ArrowUpCircleIcon } from './ArrowUpCircleIcon';
import { ArrowUpCircleFillIcon } from './ArrowUpCircleFillIcon';
import { ArrowUpCircleLineIcon } from './ArrowUpCircleLineIcon';
import { ArrowUpFillIcon } from './ArrowUpFillIcon';
import { ArrowUpLineIcon } from './ArrowUpLineIcon';
import { ArrowUpOutlineIcon } from './ArrowUpOutlineIcon';
import { ArrowUpsFillIcon } from './ArrowUpsFillIcon';
import { ArrowUpsLineIcon } from './ArrowUpsLineIcon';
import { ArrowUpwardOutlineIcon } from './ArrowUpwardOutlineIcon';
import { ChevronUpOutlineIcon } from './ChevronUpOutlineIcon';
import { LinkIcon } from './LinkIcon';
import { LinksLineIcon } from './LinksLineIcon';
import { ShareLineIcon } from './ShareLineIcon';
import { UploadOutlineIcon } from './UploadOutlineIcon';

const icons = {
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

type PropsType = {
  type: string;
};
const MaterialIcons = memo(({ type }: PropsType) => {
  const Icon = useMemo(() => icons[type], [type]);
  return <Icon />;
});

export const ArrowUp = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <g data-name="Layer 2">
      <g data-name="arrow-circle-up">
        <rect height="24" opacity="0" width="24" />
        <path d="M12.71 7.29a1 1 0 0 0-.32-.21A1 1 0 0 0 12 7h-.1a.82.82 0 0 0-.27.06.72.72 0 0 0-.19.11 1 1 0 0 0-.13.09l-3 2.86a1 1 0 0 0 1.38 1.45L11 10.34V16a1 1 0 0 0 2 0v-5.59l1.29 1.3a1 1 0 0 0 1.42 0 1 1 0 0 0 0-1.42z" />
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" />
      </g>
    </g>
  </svg>
);
