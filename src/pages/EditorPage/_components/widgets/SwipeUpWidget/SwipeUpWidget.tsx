import React, { memo } from 'react';
import { Drop } from '../_components/Drop';
import { SwipeUpWidgetControl, SwipeUpWidgetDropdown } from './_components';
import { SwipeUpWidgetParamsType } from './_types';

// const CLASS_NAME = 'SwipeUpWidget';

type PropsType = {
  isEditor?: boolean;
  params: SwipeUpWidgetParamsType;
  onChangeParams: (params: SwipeUpWidgetParamsType) => void;
};

export const SwipeUpWidget = memo(({ isEditor = false, params, onChangeParams }: PropsType) => {
  if (isEditor) {
    return (
      <Drop
        control={<SwipeUpWidgetControl params={params} />}
        dropdown={<SwipeUpWidgetDropdown params={params} onChange={onChangeParams} />}
      />
    );
  }

  return <SwipeUpWidgetControl params={params} />;
});
