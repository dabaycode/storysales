import React from 'react';
import block from 'bem-cn';
import './ClickMeWidgetControl.scss';
import { renderBackgroundStyles, renderTextBackgroundStyles } from '@modules/EditorModule/utils';
import { MaterialIcon } from '@components';
import { ClickMeWidgetParamsType } from '../../_types';

const b = block('ClickMeWidgetControl');

interface Props {
  params: ClickMeWidgetParamsType;
}

export const ClickMeWidgetControl: React.FunctionComponent<Props> = (props) => {
  const {
    fontFamily,
    fontParams,
    opacity,
    fontSize,
    iconSize,
    color,
    text,
    icon,
    borderRadius,
    backgroundColor,
    borderWidth,
    borderColor,
    hasBorder,
    hasIcon
  } = props.params;

  return (
    <div
      className={b()}
      style={{
        borderRadius,
        borderStyle: 'solid',
        borderWidth: `${hasBorder ? borderWidth : 0}px`,
        borderColor: renderBackgroundStyles(borderColor)
      }}
    >
      <div
        className={b('container', { gradient: color.type === 'gradient' })}
        style={{
          fontStyle: fontParams.style,
          fontWeight: fontParams.weight,
          fontFamily,
          fontSize,
          // @ts-ignore
          ...renderTextBackgroundStyles({ color })
        }}
      >
        {hasIcon ? (
          <MaterialIcon
            background={color}
            className={b('icon').toString()}
            color={renderBackgroundStyles(color)}
            name={icon.name}
            size={iconSize}
          />
        ) : null}

        <span className={b('text')} style={{ opacity: opacity ? +opacity / 100 : 1 }}>
          {text}
        </span>
      </div>

      <div
        className={b('background')}
        style={{
          background: renderBackgroundStyles(backgroundColor)
        }}
      />
    </div>
  );
};
