import React, { memo } from 'react';
import hexToRgba from 'hex-to-rgba';
import './EllipseWidgetControl.scss';
import { ShapeWidgetParamsType } from '@pages';
import { renderBackgroundStyles } from '../../../../../utils';

type PropsType = {
  params: ShapeWidgetParamsType;
};

export const EllipseWidgetControl = memo((props: PropsType) => {
  const { fillColor, fillOpacity, strokeThickness, strokeColor, strokeOpacity } = props.params;

  const styles = {
    background: renderBackgroundStyles(fillColor, fillOpacity),
    border: `${strokeThickness}px solid ${hexToRgba(strokeColor, strokeOpacity / 100)}`
  };

  return <div className="EllipseWidgetControl" style={styles} />;
});
