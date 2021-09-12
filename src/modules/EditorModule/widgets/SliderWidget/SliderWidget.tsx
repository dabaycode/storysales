import React, { memo } from 'react';
import { Drop } from '@custom';
import { SliderWidgetControl, SliderWidgetDropdown } from './_components';
import { SliderWidgetParamsType } from './_types';

type PropsType = {
  isEditor?: boolean;
  params: SliderWidgetParamsType;
  onChange: (params: any) => void;
  onChangeParams: (params: any) => void;
};

export const SliderWidget = memo(
  ({ isEditor = false, params, onChange, onChangeParams }: PropsType) => {
    if (isEditor) {
      return (
        <Drop control={<SliderWidgetControl params={params} onChange={onChange} />}>
          <SliderWidgetDropdown params={params} onChange={onChangeParams} />
        </Drop>
      );
    }

    return <SliderWidgetControl params={params} onChange={onChange} />;
  }
);
