import React, { memo } from 'react';
import { Drop } from '@custom';
import {
  ReadOnlyWidgetControl,
  ShapeWidgetChangeParamsType,
  ShapeWidgetDropdown,
  ShapeWidgetParamsType
} from '@pages';
import { RectangleIcon } from '../_components';
import { RectangleWidgetControl } from './_components';

type PropsType = {
  isEditor?: boolean;
  isReadOnly?: boolean;
  onChange?: (params: any) => void;
  onChangeParams?: ShapeWidgetChangeParamsType;
  opacities: Array<string>;
  params: ShapeWidgetParamsType;
  title?: string;
};

export const RectangleWidget = memo(
  ({
    isEditor = false,
    isReadOnly = false,
    onChange,
    onChangeParams,
    opacities,
    params,
    title = ''
  }: PropsType) => {
    if (isEditor && onChangeParams) {
      return (
        <Drop
          control={<RectangleWidgetControl params={params} />}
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
      return <ReadOnlyWidgetControl icon={RectangleIcon} text={title} />;
    }

    return <RectangleWidgetControl params={params} onChange={onChange} />;
  }
);

RectangleWidget.displayName = 'RectangleWidget';
