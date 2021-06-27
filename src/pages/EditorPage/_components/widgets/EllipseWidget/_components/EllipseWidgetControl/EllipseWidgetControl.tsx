import React, { memo } from 'react';
import cn from 'classnames';
import './EllipseWidgetControl.scss';
import { ShapeWidgetParamsType } from '@pages';

const CLASS_NAME = 'EllipseWidgetControl';

type PropsType = {
  params: ShapeWidgetParamsType;
  onChange?: (params: any) => void;
};

export const EllipseWidgetControl = memo(
  ({
    params: { fillColor, fillOpacity, strokeThickness, strokeColor, strokeOpacity },
    onChange
  }: PropsType) => (
    <div
      className={cn(CLASS_NAME)}
      style={{
        width: '100%',
        height: '100%',
        borderRadius: '50%',
        background: fillColor,
        opacity: fillOpacity || strokeOpacity,
        border: `${strokeThickness}px solid ${strokeColor}`
      }}
    />
  )
);

EllipseWidgetControl.displayName = 'EllipseWidgetControl';
