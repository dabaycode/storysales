import React from 'react';
import './EllipseWidgetControl.scss';
import { EllipseWidgetParamsType } from '@modules';
import { renderBackgroundStyles, renderBorderStyles } from '../../../../utils';

type PropsType = {
  params: EllipseWidgetParamsType;
};

export const EllipseWidgetControl = React.memo((props: PropsType) => {
  const { fillColor, strokeThickness, strokeColor, widgetOpacity, hasBorder } = props.params;

  const styles = {
    opacity: widgetOpacity / 100,
    // padding: `${hasBorder ? strokeThickness : 0}px`,
    borderStyle: 'solid',
    borderWidth: `${hasBorder ? strokeThickness : 0}px`,
    borderColor: renderBackgroundStyles(strokeColor)
  };

  const backgroundStyles = {
    background: renderBackgroundStyles(fillColor)
  };

  return (
    <div className="EllipseWidgetControl" style={styles}>
      <div className="EllipseWidgetControl__background" style={backgroundStyles} />
    </div>
  );
});
