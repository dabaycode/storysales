import React, { memo } from 'react';
import cn from 'classnames';
import { RectangleWidgetParamsType } from '../../_types';
import './RectangleWidgetControl.scss';

const CLASS_NAME = 'RectangleWidgetControl';

type PropsType = {
  params: RectangleWidgetParamsType;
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
    }
  }: PropsType) => (
    <div
      className={cn(CLASS_NAME)}
      style={{
        background: fillColor,
        borderRadius: fillBorderRadius,
        opacity: fillOpacity,
        border: `${strokeThickness}px solid rgba(${strokeColor})`
      }}
    />
  )
);

RectangleWidgetControl.displayName = 'RectangleWidgetControl';
