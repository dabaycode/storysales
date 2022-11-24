import React, { memo } from 'react';
import { SliderWidgetControl } from './_components';
import { SliderWidgetParamsType } from './_types';

type PropsType = {
  isEditor?: boolean;
  params: SliderWidgetParamsType;
  onChangeParams: (params: any) => void;
};

export const SliderWidget = memo(({ isEditor = false, params, onChangeParams }: PropsType) => (
  <SliderWidgetControl params={params} />
));
