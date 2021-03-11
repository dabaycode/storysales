import React, { memo } from 'react';
import { Drop } from '@custom';
import { ReadOnlyWidgetControl } from '@pages';
import { EllipseWidgetControl, EllipseWidgetDropdown } from './_components';
import { EllipseWidgetChangeParamsType, EllipseWidgetParamsType } from './_types';

type PropsType = {
  value?: 'confirm' | 'decline';
  title?: string;
  isEditor?: boolean;
  isReadOnly?: boolean;
  onChange: (params: any) => void;
  onChangeParams: EllipseWidgetChangeParamsType;
  params: EllipseWidgetParamsType;
};

export const EllipseWidget = memo(
  ({
    title = '',
    isEditor = false,
    isReadOnly = false,
    value,
    params,
    onChange,
    onChangeParams
  }: PropsType) => {
    if (isEditor) {
      return (
        <Drop
          control={<EllipseWidgetControl params={params} value={value} />}
          dropdown={<EllipseWidgetDropdown params={params} onChange={onChangeParams} />}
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
