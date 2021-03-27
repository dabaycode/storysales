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
  opacities?: Array<string>;
  params?: ShapeWidgetParamsType;
  readOnlyTitle?: string;
};

export const RectangleWidget = memo(
  ({
    isEditor = false,
    isReadOnly = false,
    onChange,
    onChangeParams,
    opacities,
    params,
    readOnlyTitle = ''
  }: PropsType) => {
    if (isEditor && params && opacities && onChangeParams) {
      return (
        <Drop control={<RectangleWidgetControl params={params} />}>
          <ShapeWidgetDropdown
            opacities={opacities}
            params={params}
            withBorderRadius
            onChange={onChangeParams}
          />
        </Drop>
      );
    }

    if (isReadOnly || !params) {
      return <ReadOnlyWidgetControl icon={RectangleIcon} text={readOnlyTitle} />;
    }

    return <RectangleWidgetControl params={params} onChange={onChange} />;
  }
);
