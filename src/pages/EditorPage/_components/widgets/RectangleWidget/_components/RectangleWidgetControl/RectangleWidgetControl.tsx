import React, { memo } from 'react';
import './RectangleWidgetControl.scss';
import hexToRgba from 'hex-to-rgba';
import { ShapeWidgetParamsType } from '@pages';
import { renderBackgroundStyles } from '../../../../../utils';

type PropsType = {
  params: ShapeWidgetParamsType;
};

export const RectangleWidgetControl = memo((props: PropsType) => {
  const {
    fillColor,
    fillBorderRadius,
    fillOpacity,
    strokeThickness,
    strokeColor,
    strokeOpacity
  } = props.params;

  const styles = {
    background: renderBackgroundStyles(fillColor, fillOpacity),
    borderRadius: `${fillBorderRadius}px`,
    border: `${strokeThickness}px solid ${hexToRgba(strokeColor, strokeOpacity / 100)}`
  };

  return <div className="RectangleWidgetControl" style={styles} />;
});
