import React, { memo } from 'react';
import './RectangleWidgetControl.scss';
import hexToRgba from 'hex-to-rgba';
import { RectangleWidgetParamsType, ShapeWidgetParamsType } from '@modules';
import { renderBackgroundStyles, renderBorderStyles } from '../../../../utils';

type PropsType = {
  params: RectangleWidgetParamsType;
};

export const RectangleWidgetControl = memo((props: PropsType) => {
  const {
    fillColor,
    fillBorderRadius,
    fillOpacity,
    strokeThickness,
    strokeColor,
    strokeOpacity,
    hasBorder
  } = props.params;

  const styles = {
    padding: `${hasBorder ? strokeThickness : 0}px`,
    background: renderBackgroundStyles(strokeColor, strokeOpacity),
    borderRadius: `${fillBorderRadius}px`
  };

  const backgroundStyles = {
    background: renderBackgroundStyles(fillColor, fillOpacity),
    borderRadius: `${fillBorderRadius - strokeThickness}px`
  };

  return (
    <div className="RectangleWidgetControl" style={styles}>
      <div className="RectangleWidgetControl__background" style={backgroundStyles} />
    </div>
  );
});
