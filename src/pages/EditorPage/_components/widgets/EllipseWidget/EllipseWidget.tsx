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
  opacities: Array<string>;
  params: ShapeWidgetParamsType;
  title?: string;
};

export const EllipseWidget = memo(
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
          control={<EllipseWidgetControl params={params} />}
          dropdown={
            <ShapeWidgetDropdown opacities={opacities} params={params} onChange={onChangeParams} />
          }
        />
      );
    }

    if (isReadOnly) {
      return <ReadOnlyWidgetControl icon={EllipseIcon} text={title} />;
    }

    return <EllipseWidgetControl params={params} onChange={onChange} />;
  }
);

EllipseWidget.displayName = 'EllipseWidget';
