import React from 'react';
import block from 'bem-cn';
import './ClickMeWidgetControl.scss';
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
    borderColor
  } = props.params;

  return (
    <div
      className={b()}
      style={{
        fontFamily,
        fontSize,
        color,
        borderRadius,
        backgroundColor,
        borderWidth,
        borderColor
      }}
    >
      <MaterialIcon className={b('icon')} />
      {text}
    </div>
  );
};
