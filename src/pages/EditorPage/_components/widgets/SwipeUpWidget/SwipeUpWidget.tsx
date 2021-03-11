import React, { memo } from 'react';
import { Drop } from '@custom';
import { SwipeUpWidgetControl, SwipeUpWidgetDropdown } from './_components';
import { SwipeUpWidgetParamsType } from './_types';
import { ReadOnlyWidgetControl } from '../_components';

// const CLASS_NAME = 'SwipeUpWidget';

type PropsType = {
  fontFamilies?: any;
  fontSizes?: any;
  isEditor?: boolean;
  isReadOnly?: boolean;
  onChangeParams: (params: SwipeUpWidgetParamsType) => void;
  params: SwipeUpWidgetParamsType;
};

export const SwipeUpWidget = memo(
  ({
    isEditor = false,
    isReadOnly = false,
    params,
    fontFamilies,
    fontSizes,
    onChangeParams
  }: PropsType) => {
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

    if (isReadOnly) {
      return <ReadOnlyWidgetControl iconType="swipe-up" text={params.text} />;
    }

    return <SwipeUpWidgetControl params={params} />;
  }
);

SwipeUpWidget.displayName = 'SwipeUpWidget';
