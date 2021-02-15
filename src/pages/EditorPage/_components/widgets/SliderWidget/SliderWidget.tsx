import React, { memo } from 'react';
import { EmojiProps } from 'emoji-mart';
import { Drop } from '../_components/Drop';
import { SliderWidgetControl, SliderWidgetDropdown } from './_components';

type PropsType = {
  value: number | string;
  params: {
    emoji: EmojiProps;
    color: string;
    text?: string;
  };
  onChange: (params: any) => void;
  onChangeParams: (params: any) => void;
};

export const SliderWidget = memo(({ value = 50, params, onChange, onChangeParams }: PropsType) => (
  <Drop
    control={<SliderWidgetControl params={params} value={value} onChange={onChange} />}
    dropdown={<SliderWidgetDropdown params={params} onChange={onChangeParams} />}
  />
));
