import React from 'react';
import block from 'bem-cn';
import './ClickMeWidgetControl.scss';
import { renderBackgroundStyles } from '@modules/EditorModule/utils';
import { MaterialIcon } from '@components';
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
    icon,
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
        <MaterialIcon className={b('icon').toString()} color={color} name={icon.name} />
      ) : null}

      <span style={{ opacity: opacity ? +opacity / 100 : 1 }}>{text}</span>
    </div>
  );
};
