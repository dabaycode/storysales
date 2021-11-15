import React, { memo } from 'react';
import { Drop } from '@custom';
import { SliderWidgetControl } from './_components';
import { SliderWidgetParamsType } from './_types';

type PropsType = {
  isEditor?: boolean;
  params: SliderWidgetParamsType;
  onChange: (params: any) => void;
  onChangeParams: (params: any) => void;
};

export const SliderWidget = memo(
  ({ isEditor = false, params, onChange, onChangeParams }: PropsType) => (
    <SliderWidgetControl params={params} onChange={onChange} />
  )
);
