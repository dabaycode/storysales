import React, { memo } from 'react';
import { Drop } from '../_components/Drop';
import { SwipeUpWidgetControl, SwipeUpWidgetDropdown } from './_components';
import { SwipeUpWidgetParamsType } from './_types';

// const CLASS_NAME = 'SwipeUpWidget';

type PropsType = {
  fontFamilies?: any;
  fontSizes?: any;
  isEditor?: boolean;
  onChangeParams: (params: SwipeUpWidgetParamsType) => void;
  params: SwipeUpWidgetParamsType;
};

export const SwipeUpWidget = memo(
  ({ isEditor = false, params, fontFamilies, fontSizes, onChangeParams }: PropsType) => {
    if (isEditor) {
      return (
        <Drop
          control={<SwipeUpWidgetControl params={params} />}
          dropdown={
            <SwipeUpWidgetDropdown
              fontFamilies={fontFamilies}
              fontSizes={fontSizes}
              params={params}
              onChange={onChangeParams}
            />
          }
        />
      );
    }

    return <SwipeUpWidgetControl isReadOnly params={params} />;
  }
);

SwipeUpWidget.displayName = 'SwipeUpWidget';
