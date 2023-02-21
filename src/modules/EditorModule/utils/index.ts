import hexToRgba from 'hex-to-rgba';
import hexOpacity from 'hex-opacity';
import rgb2hex from 'rgb2hex';
import { getScalableValue } from '@features';
import React from 'react';
import parseColor from 'parse-color';
import { GoogleFont } from '@features/stories/editorSettings/components/SettingsFontSelector/SettingsFontSelector';
import {
  BackgroundType,
  BorderType,
  WidgetPositionLimitsType,
  WidgetPositionType,
  WidgetsTypes
} from '@storysdk/react';
import { MaterialIconToString } from '@components';

function renderColor(color: string, opacity?: number) {
  if (color.includes('#') && opacity) {
    color = hexOpacity.create(color, opacity / 100);
  }

  return color;
}

function renderGradient(colors: string[], opacity?: number) {
  const first = renderColor(colors[0], opacity);
  const second = renderColor(colors[1], opacity);

  return `linear-gradient(180deg, ${first} 0%, ${second} 100%)`;
}

export const renderBackgroundStyles = (background?: BackgroundType, opacity?: number): string => {
  let color = background?.value ?? '#FFFFFF';

  switch (background?.type) {
    case 'color':
      if (color.includes('#') && opacity !== undefined) {
        color = hexOpacity.create(background.value, opacity / 100);
      } else if (opacity !== undefined) {
        const parsed = parseColor(background.value);
        return `rgba(${parsed.rgb[0]}, ${parsed.rgb[1]}, ${parsed.rgb[2]}, ${opacity / 100})`;
      }
      return color as string;
    case 'gradient':
      return `linear-gradient(180deg, ${background.value[0]} 0%, ${background.value[1]} 100%)`;
    case 'image':
      return `url('${background.value}') center / cover no-repeat`;
    default:
      return 'transparent';
  }
};

export const renderColorFromRgba = (color: string) => {
  if (color.includes('rgba')) {
    return rgb2hex(color).hex;
  }

  return color.slice(0, 7);
};

export const roundToPercent = (value?: number) => (value ? Math.round(value * 100) : 0);

export const getChangedOpacityColor = (color: string, opacity: number) => {
  const parsedColor = parseColor(color);

  const newColor = `rgba(${parsedColor.rgba[0]}, ${parsedColor.rgba[1]}, ${parsedColor.rgba[2]}, ${
    opacity / 100 > 1 ? 1 : opacity / 100
  })`;

  const hex = rgb2hex(newColor);

  return hexOpacity.create(hex.hex, hex.alpha);
};

export const getOpacityFromColor = (color: string) => {
  const parsed = parseColor(hexToRgba(color));

  return Math.round(parsed.rgba[parsed.rgba.length - 1] * 100);
};

export const getRealElementSize = (id: string) => {
  const element = document.querySelector(`#${id}`);

  if (element) {
    return { realWidth: element.clientWidth, realHeight: element.clientHeight };
  }

  return { realWidth: 0, realHeight: 0 };
};

interface Stroke {
  strokeThickness: number;
  strokeColor: BorderType;
  strokeOpacity: number;
  fillBorderRadius?: number;
}

export function renderBorderStyles({
  strokeThickness,
  strokeColor,
  strokeOpacity,
  fillBorderRadius
}: Stroke): any {
  switch (strokeColor.type) {
    case 'color':
      return {
        border: `${strokeThickness}px solid ${renderColor(strokeColor.value, strokeOpacity)}`
      };
    case 'gradient':
      return {
        border: `${strokeThickness}px solid`,
        borderImageSlice: `1`,
        borderImageSource: renderGradient(strokeColor.value, strokeOpacity),
        borderRadius: `${fillBorderRadius}px`
      };
    default:
      return {
        background: 'transparent'
      };
  }
}

export function renderTextBackgroundStyles({
  color,
  opacity,
  returnType
}: {
  color: BorderType;
  opacity?: number;
  returnType?: string;
}): React.CSSProperties | string {
  switch (color.type) {
    case 'color':
      if (returnType === 'string') {
        return `color: ${color.value}`;
      }

      return {
        color: color.value
      };
    case 'gradient':
      if (returnType === 'string') {
        return `background: ${renderGradient(color.value, opacity)}`;
      }

      return {
        background: renderGradient(color.value, opacity)
      };
    default:
      if (returnType === 'string') {
        return `background: transparent`;
      }

      return {
        background: 'transparent'
      };
  }
}

export const calculateElementSize = (
  position: WidgetPositionType,
  positionLimits: WidgetPositionLimitsType,
  elementSize: number
) =>
  positionLimits.minWidth
    ? getScalableValue(Math.round((elementSize * +position.width) / positionLimits?.minWidth))
    : getScalableValue(elementSize);

export const calculateElementSizeByHeight = (
  position: WidgetPositionType,
  positionLimits: WidgetPositionLimitsType,
  elementSize: number
) =>
  positionLimits.minHeight
    ? getScalableValue(Math.round((elementSize * position.height) / positionLimits?.minHeight))
    : getScalableValue(elementSize);

export const getFontLink = (fonts: GoogleFont[]) => {
  if (fonts.length) {
    return `<link type="text/css" rel="stylesheet" id="googleFonts" href="https://fonts.googleapis.com/css2?family=${fonts
      .map((font) => font.family.split(' ').join('+'))
      .join('&family=')}">`;
  }

  return null;
};

export const utf2Html = (str: any) =>
  [...str].map((char) => (char.codePointAt() > 127 ? `&#${char.codePointAt()};` : char)).join('');

export const getTextWidgetLayout = (
  widget: WidgetsTypes,
  position: any,
  params: any,
  fonts: GoogleFont[]
) => {
  const fontLink = getFontLink(fonts);
  const IMAGE_QUALITY_INDEX = 1;

  switch (widget) {
    case WidgetsTypes.TEXT:
      return {
        width: Math.round(position.realWidth * IMAGE_QUALITY_INDEX),
        height: Math.round(position.realHeight * IMAGE_QUALITY_INDEX),
        head: fontLink || '',
        body: `<div class="TextWidgetControl" style="opacity: ${
          params.widgetOpacity ? +params.widgetOpacity / 100 : 1
        };" ><div class="TextWidgetControl__container ${
          params.color.type === 'gradient' ? 'TextWidgetControl__container_gradient' : ''
        }" style="font-style: ${params.fontParams.style}; font-weight: ${
          params.fontParams.weight
        }; font-family: ${params.fontFamily}; font-size: ${Math.round(
          params.fontSize * IMAGE_QUALITY_INDEX
        )}px; text-align: ${params.align}; ${renderTextBackgroundStyles({
          color: params.color,
          returnType: 'string'
        })}"><span class="TextWidgetControl__span">${params.text}</span></div>${
          params.withFill
            ? `<div class="TextWidgetControl__background" style="background: ${renderBackgroundStyles(
                params.backgroundColor
              )}"></div>`
            : ''
        }</div>`,
        css: `
        html, body {
          margin: 0;
          padding: 0;
        }
        * {
          box-sizing: border-box;
        }
        .TextWidgetControl {
          position: relative;
          border-radius: 8px;
          overflow: hidden;
        }
        .TextWidgetControl__container {
          position: relative;
          width: 100%;
          height: 100%;
          z-index: 1;
        }
        .TextWidgetControl__container_gradient {
          -webkit-background-clip: text !important;
          -webkit-text-fill-color: transparent;
        }
        .TextWidgetControl__span {
          word-break: break-word;
        }
        .TextWidgetControl__background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
        }`
      };
    case WidgetsTypes.CLICK_ME:
      return {
        width: Math.round(position.realWidth * IMAGE_QUALITY_INDEX),
        height: Math.round(position.realHeight * IMAGE_QUALITY_INDEX),
        css: `
        html, body {
          margin: 0;
          padding: 0;
        }
        * {
          box-sizing: border-box;
        }
        .ClickMeWidgetControl {
          width: 100%;
          height: 100%;
          position: relative;
          overflow: hidden;
          flex-grow: 1;
        }
        .ClickMeWidgetControl__container {
          width: 100%;
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 14px;
          position: relative;
          z-index: 2;
        }
        .ClickMeWidgetControl__background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }
        .ClickMeWidgetControl__icon {
          padding: 0;
          margin-right: 9px;
          display: flex;
          align-self: center;
          background: none;
          border: none;
          justify-content: center;
          align-items: center;
        }
        .MaterialIcon>svg {
          width: 100%;
          height: 100%;
        }`,
        head: fontLink || '',
        body: `<div class="ClickMeWidgetControl" style="height: ${Math.round(
          position.realHeight * IMAGE_QUALITY_INDEX
        )}px; border-radius: ${
          params.borderRadius * IMAGE_QUALITY_INDEX
        }px; border-style: solid; border-width: ${
          params.hasBorder ? params.borderWidth : 0
        }px; border-color: ${
          params.borderColor.value
        }"><div class="ClickMeWidgetControl__container ${
          params.color.type === 'gradient' ? 'ClickMeWidgetControl__container_gradient' : ''
        }" style="font-style: ${params.fontParams.style}; font-weight: ${
          params.fontParams.weight
        }; font-family: ${params.fontFamily}; font-size: ${Math.round(
          params.fontSize * IMAGE_QUALITY_INDEX
        )}px; ${renderTextBackgroundStyles({
          color: params.color,
          returnType: 'string'
        })}">${MaterialIconToString({
          name: params.icon.name,
          className: 'ClickMeWidgetControl__icon',
          color: renderBackgroundStyles(params.color),
          background: params.color,
          size: params.iconSize * IMAGE_QUALITY_INDEX
        })}<span class="ClickMeWidgetControl__text" style="opacity: ${
          params.opacity ? +params.opacity / 100 : 1
        };">${
          params.text
        }</span></div><div class="ClickMeWidgetControl__background" style="background: ${renderBackgroundStyles(
          params.backgroundColor
        )};"></div></div>`
      };

    case WidgetsTypes.SWIPE_UP:
      return {
        width: Math.round(position.realWidth * IMAGE_QUALITY_INDEX),
        height: Math.round(position.realHeight * IMAGE_QUALITY_INDEX),
        css: ` 
        html, body {
          margin: 0;
          padding: 0;
        }
        * {
          box-sizing: border-box;
        }
        .SwipeUpWidgetControl {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .SwipeUpWidgetControl__icon {
          display: flex;
          margin-bottom: 2px;
        } 
        .SwipeUpWidgetControl__text {
          text-align: center;
          line-height: 120%;
        }
        .MaterialIcon {
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
        }
        .MaterialIcon>svg {
          width: 100%;
          height: 100%;
        }
        `,
        head: fontLink || '',
        body: `<div class="SwipeUpWidgetControl" style="font-family: ${
          params.fontFamily
        }; font-size: ${Math.round(params.fontSize * IMAGE_QUALITY_INDEX)}px; font-style: ${
          params.fontParams.style
        }; font-weight: ${params.fontParams.weight}; ${renderTextBackgroundStyles({
          color: params.color,
          returnType: 'string'
        })};"><div class="SwipeUpWidgetControl__icon">
        ${MaterialIconToString({
          name: params.icon.name,
          color: renderBackgroundStyles(params.color),
          background: params.color,
          size: params.iconSize * IMAGE_QUALITY_INDEX
        })}</div><span class="SwipeUpWidgetControl__text">${params.text}</span></div>`
      };
    case WidgetsTypes.RECTANGLE:
      return {
        width: Math.round(position.realWidth * IMAGE_QUALITY_INDEX),
        height: Math.round(position.realHeight * IMAGE_QUALITY_INDEX),
        head: fontLink || '',
        body: `<div style="width: ${Math.round(
          position.realWidth * IMAGE_QUALITY_INDEX
        )}px; height: ${Math.round(
          position.realHeight * IMAGE_QUALITY_INDEX
        )}px"><div class="RectangleWidgetControl" style="border-radius: ${
          params.fillBorderRadius * IMAGE_QUALITY_INDEX
        }px; border-style: solid; border-width: ${
          params.hasBorder ? params.strokeThickness : 0
        }px; border-color: ${renderBackgroundStyles(params.strokeColor)}; opacity: ${
          params.widgetOpacity ? +params.widgetOpacity / 100 : 1
        };"><div class="RectangleWidgetControl__background" style="background: ${renderBackgroundStyles(
          params.fillColor
        )}; border-radius: ${
          params.fillBorderRadius - params.strokeThickness
        }px;"></div></div></div>`,
        css: `
        html, body {
          margin: 0;
          padding: 0;
        }
        * {
          box-sizing: border-box;
        }
        .RectangleWidgetControl {
          width: 100%;
          height: 100%;
          background-position: center;
          background-size: cover;
          flex-grow: 1;
        }
        .RectangleWidgetControl__background {
          width: 100%;
          height: 100%;
        }`
      };
    case WidgetsTypes.ELLIPSE:
      return {
        width: Math.round(position.realWidth * IMAGE_QUALITY_INDEX),
        height: Math.round(position.realHeight * IMAGE_QUALITY_INDEX),
        head: fontLink || '',
        body: `<div style="width: ${Math.round(
          position.realWidth * IMAGE_QUALITY_INDEX
        )}px; height: ${Math.round(
          position.realHeight * IMAGE_QUALITY_INDEX
        )}px"><div class="EllipseWidgetControl" style="border-style: solid; border-width: ${
          params.hasBorder ? params.strokeThickness : 0
        }px; border-color: ${renderBackgroundStyles(params.strokeColor)}; opacity: ${
          params.widgetOpacity ? +params.widgetOpacity / 100 : 1
        };"><div class="EllipseWidgetControl__background" style="background: ${renderBackgroundStyles(
          params.fillColor
        )};"></div></div></div>`,
        css: `
        html, body {
          margin: 0;
          padding: 0;
        }
        * {
          box-sizing: border-box;
        }
        .EllipseWidgetControl {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          flex-grow: 1;
        }        
        .EllipseWidgetControl__background {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background-position: center;
          background-size: cover;
        }`
      };
  }
  return { body: '<div></div>' };
};
