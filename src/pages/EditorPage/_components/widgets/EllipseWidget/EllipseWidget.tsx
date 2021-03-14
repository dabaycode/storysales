import React, { memo } from 'react';
import { Drop } from '@custom';
import { ReadOnlyWidgetControl, ShapeWidgetDropdown } from '@pages';
import { EllipseWidgetControl } from './_components';

type PropsType = {
  title?: string;
  isEditor?: boolean;
  isReadOnly?: boolean;
  onChange: (params: any) => void;
  onChangeParams: any;
  params: any;
  opacities: any;
};

export const EllipseWidget = memo(
  ({
    title = '',
    isEditor = false,
    isReadOnly = false,
    params,
    opacities,
    onChange,
    onChangeParams
  }: PropsType) => {
    if (isEditor) {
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
      return <ReadOnlyWidgetControl iconType="ellipse" text={title} />;
    }

    return <EllipseWidgetControl params={params} onChange={onChange} />;
  }
);

EllipseWidget.displayName = 'EllipseWidget';
