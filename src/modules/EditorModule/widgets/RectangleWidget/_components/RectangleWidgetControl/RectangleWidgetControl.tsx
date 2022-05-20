import React, { memo } from 'react';
import './RectangleWidgetControl.scss';
import { RectangleWidgetParamsType } from '@modules';
import { renderBackgroundStyles } from '../../../../utils';

type PropsType = {
  params: RectangleWidgetParamsType;
};

export const RectangleWidgetControl = memo((props: PropsType) => {
  const {
    fillColor,
    fillBorderRadius,
    strokeThickness,
    strokeColor,
    widgetOpacity,
    hasBorder
  } = props.params;

  const styles = {
    // padding: `${hasBorder ? strokeThickness : 0}px`,
    borderStyle: 'solid',
    borderWidth: `${hasBorder ? strokeThickness : 0}px`,
    borderColor: renderBackgroundStyles(strokeColor),
    // background: renderBackgroundStyles(strokeColor, strokeOpacity),
    borderRadius: `${fillBorderRadius}px`,
    opacity: widgetOpacity / 100
  };

  const backgroundStyles = {
    background: renderBackgroundStyles(fillColor),
    borderRadius: `${fillBorderRadius - strokeThickness}px`
  };

  return (
    <div className="RectangleWidgetControl" style={styles}>
      <div className="RectangleWidgetControl__background" style={backgroundStyles} />
    </div>
  );
});
