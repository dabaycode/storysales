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
    if (isReadOnly || !params) {
      return <ReadOnlyWidgetControl icon={EllipseIcon} justifyStart text={readOnlyTitle} />;
    }

    return <EllipseWidgetControl params={params} />;
  }
);
