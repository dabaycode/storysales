import React, { memo } from 'react';
import cn from 'classnames';
import './RectangleWidgetControl.scss';
import { ShapeWidgetParamsType } from '@pages';

const CLASS_NAME = 'RectangleWidgetControl';

type PropsType = {
  params: ShapeWidgetParamsType;
  onChange?: (params: any) => void;
};

export const RectangleWidgetControl = memo(
  ({
    params: {
      fillColor,
      fillBorderRadius,
      fillOpacity,
      strokeThickness,
      strokeColor,
      strokeOpacity
    },
    onChange
  }: PropsType) => (
    <div
      className={cn(CLASS_NAME)}
      style={{
        background: fillColor,
        borderRadius: fillBorderRadius,
        opacity: fillOpacity || strokeOpacity,
        border: `${strokeThickness}px solid rgba(${strokeColor})`
      }}
    />
  )
);

RectangleWidgetControl.displayName = 'RectangleWidgetControl';
