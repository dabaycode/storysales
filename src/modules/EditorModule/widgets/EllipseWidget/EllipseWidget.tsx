import React, { memo } from 'react';
import {
  EllipseWidgetParamsType,
  ReadOnlyWidgetControl,
  ShapeWidgetDropdown,
  ShapeWidgetParamsType
} from '@modules';
import { Drop } from '@custom';
import { EllipseIcon } from '../_components';
import { EllipseWidgetControl } from './_components';

type PropsType = {
  isEditor?: boolean;
  isReadOnly?: boolean;
  onChange?: (params: any) => void;
  onChangeParams?: (params: EllipseWidgetParamsType) => void;
  opacities?: Array<string>;
  params?: EllipseWidgetParamsType;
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

    return <EllipseWidgetControl params={params} />;
  }
);
