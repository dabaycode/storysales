import React, { memo } from 'react';
import { Drop } from '@custom';
import { ReadOnlyWidgetControl, ShapeWidgetDropdown, ShapeWidgetParamsType } from '@pages';
import { EllipseIcon } from '../_components';
import { EllipseWidgetControl } from './_components';

type PropsType = {
  isEditor?: boolean;
  isReadOnly?: boolean;
  onChange?: (params: any) => void;
  onChangeParams?: (params: ShapeWidgetParamsType) => void;
  opacities?: Array<string>;
  params?: ShapeWidgetParamsType;
  readOnlyTitle?: string;
};

export const EllipseWidget = memo(
  ({
    isEditor = false,
    isReadOnly = false,
    onChange,
    onChangeParams,
    opacities,
    params,
    readOnlyTitle = ''
  }: PropsType) => {
    if (isEditor && params && onChangeParams && opacities) {
      return (
        <Drop control={<EllipseWidgetControl params={params} />}>
          <ShapeWidgetDropdown opacities={opacities} params={params} onChange={onChangeParams} />
        </Drop>
      );
    }

    if (isReadOnly || !params) {
      return <ReadOnlyWidgetControl icon={EllipseIcon} text={readOnlyTitle} />;
    }

    return <EllipseWidgetControl params={params} onChange={onChange} />;
  }
);
