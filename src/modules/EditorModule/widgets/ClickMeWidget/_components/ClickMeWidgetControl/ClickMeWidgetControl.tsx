import React from 'react';
import block from 'bem-cn';
import './ClickMeWidgetControl.scss';
import { renderBackgroundStyles } from '@modules/EditorModule/utils';
import { ClickMeWidgetParamsType } from '../../_types';

const b = block('ClickMeWidgetControl');

interface Props {
  params: ClickMeWidgetParamsType;
}

export const ClickMeWidgetControl: React.FunctionComponent<Props> = (props) => {
  const {
    fontFamily,
    fontSize,
    color,
    text,
    icon: { MaterialIcon },
    borderRadius,
    backgroundColor,
    borderWidth,
    borderColor,
    hasBorder
  } = props.params;

  const border = hasBorder ? `${borderWidth}px solid ${borderColor}` : 'none';

  return (
    <div
      className={b()}
      style={{
        fontFamily,
        fontSize,
        color,
        borderRadius,
        backgroundColor: renderBackgroundStyles(backgroundColor),
        border
      }}
    >
      {MaterialIcon && <MaterialIcon className={b('icon').toString()} color={color} />}
      {text}
    </div>
  );
};
