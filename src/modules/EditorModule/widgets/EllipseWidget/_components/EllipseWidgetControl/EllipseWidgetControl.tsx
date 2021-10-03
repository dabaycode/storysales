import React from 'react';
import hexToRgba from 'hex-to-rgba';
import './EllipseWidgetControl.scss';
import { EllipseWidgetParamsType } from '@modules';
import { renderBackgroundStyles } from '../../../../utils';

type PropsType = {
  params: EllipseWidgetParamsType;
};

export const EllipseWidgetControl = React.memo((props: PropsType) => {
  const { fillColor, fillOpacity, strokeThickness, strokeColor, strokeOpacity } = props.params;

  const styles = {
    background: renderBackgroundStyles(fillColor, fillOpacity),
    border: `${strokeThickness}px solid ${hexToRgba(strokeColor, strokeOpacity / 100)}`
  };

  return <div className="EllipseWidgetControl" style={styles} />;
});
