import React, { memo } from 'react';
import { Drop } from '../_components/Drop';
import { SliderWidgetControl, SliderWidgetDropdown } from './_components';
import { SliderWidgetParamsType } from './_types';

type PropsType = {
  isEditor?: boolean;
  value: number | string;
  params: SliderWidgetParamsType;
  onChange: (params: any) => void;
  onChangeParams: (params: any) => void;
};

export const SliderWidget = memo(
  ({ isEditor = false, value = 50, params, onChange, onChangeParams }: PropsType) => {
    if (isEditor) {
      return (
        <Drop
          control={<SliderWidgetControl params={params} value={value} onChange={onChange} />}
          dropdown={<SliderWidgetDropdown params={params} onChange={onChangeParams} />}
        />
      );
    }

    return <SliderWidgetControl params={params} value={value} onChange={onChange} />;
  }
);
