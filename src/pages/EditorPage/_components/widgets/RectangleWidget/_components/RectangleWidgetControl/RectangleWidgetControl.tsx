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
        width: '100%',
        height: '100%',
        background: fillColor,
        borderRadius: `${fillBorderRadius}px`,
        opacity: fillOpacity || strokeOpacity,
        border: `${strokeThickness}px solid ${strokeColor}`
      }}
    />
  )
);

RectangleWidgetControl.displayName = 'RectangleWidgetControl';
