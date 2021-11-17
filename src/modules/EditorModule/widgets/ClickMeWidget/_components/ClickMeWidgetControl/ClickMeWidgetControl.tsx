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
    fontStyle,
    opacity,
    fontSize,
    color,
    text,
    icon: { MaterialIcon },
    borderRadius,
    borderOpacity,
    backgroundColor,
    borderWidth,
    borderColor,
    hasBorder,
    hasIcon
  } = props.params;

  const border = hasBorder ? `${borderWidth}px solid ${borderColor}` : 'none';

  return (
    <div
      className={b()}
      style={{
        fontStyle,
        fontFamily,
        fontSize,
        color,
        borderRadius,
        backgroundColor: renderBackgroundStyles(backgroundColor),
        border
      }}
    >
      {hasIcon ? (
        <>{MaterialIcon && <MaterialIcon className={b('icon').toString()} color={color} />}</>
      ) : null}

      <span style={{ opacity: opacity / 100 }}>{text}</span>
    </div>
  );
};
