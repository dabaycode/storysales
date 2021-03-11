import React, { memo } from 'react';
import { Drop } from '@custom';
import { ReadOnlyWidgetControl } from '@pages';
import { RectangleWidgetControl, RectangleWidgetDropdown } from './_components';
import { RectangleWidgetChangeParamsType, RectangleWidgetParamsType } from './_types';

type PropsType = {
  value?: 'confirm' | 'decline';
  title?: string;
  isEditor?: boolean;
  isReadOnly?: boolean;
  onChange: (params: any) => void;
  onChangeParams: RectangleWidgetChangeParamsType;
  params: RectangleWidgetParamsType;
};

export const RectangleWidget = memo(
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
          control={<RectangleWidgetControl params={params} value={value} />}
          dropdown={<RectangleWidgetDropdown params={params} onChange={onChangeParams} />}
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
