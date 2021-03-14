import React, { memo } from 'react';
import { Drop } from '@custom';
import {
  ReadOnlyWidgetControl,
  ShapeWidgetChangeParamsType,
  ShapeWidgetDropdown,
  ShapeWidgetParamsType
} from '@pages';
import { RectangleWidgetControl } from './_components';

type PropsType = {
  value?: 'confirm' | 'decline';
  title?: string;
  isEditor?: boolean;
  isReadOnly?: boolean;
  opacities: any;
  onChange?: (params: any) => void;
  onChangeParams: ShapeWidgetChangeParamsType;
  params: ShapeWidgetParamsType;
};

export const RectangleWidget = memo(
  ({
    title = '',
    isEditor = false,
    isReadOnly = false,
    value,
    opacities,
    params,
    onChange,
    onChangeParams
  }: PropsType) => {
    if (isEditor) {
      return (
        <Drop
          control={<RectangleWidgetControl params={params} value={value} />}
          dropdown={
            <ShapeWidgetDropdown
              opacities={opacities}
              params={params}
              withBorderRadius
              onChange={onChangeParams}
            />
          }
        />
      );
    }

    if (isReadOnly) {
      return <ReadOnlyWidgetControl iconType="rectangle" text={title} />;
    }

    return <RectangleWidgetControl params={params} onChange={onChange} />;
  }
);

RectangleWidget.displayName = 'RectangleWidget';
