import React, { memo } from 'react';
import {
  ReadOnlyWidgetControl,
  RectangleWidgetParamsType,
  ShapeWidgetChangeParamsType,
  ShapeWidgetDropdown,
  ShapeWidgetParamsType
} from '@modules';
import { Drop } from '@custom';
import { RectangleIcon } from '../_components';
import { RectangleWidgetControl } from './_components';

type PropsType = {
  isEditor?: boolean;
  isReadOnly?: boolean;
  onChange?: (params: any) => void;
  onChangeParams?: ShapeWidgetParamsType;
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
  }: PropsType) => <ReadOnlyWidgetControl icon={RectangleIcon} justifyStart text={readOnlyTitle} />
);
