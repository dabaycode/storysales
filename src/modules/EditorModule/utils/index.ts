import hexToRgba from 'hex-to-rgba';
import rgb2hex from 'rgb2hex';
import {
  BorderType,
  BackgroundType,
  WidgetPositionType,
  WidgetPositionLimitsType,
  ElementSizeType
} from '@features';
import React, { memo } from 'react';
import parseColor from 'parse-color';

function renderColor(color: string, opacity?: number) {
  if (color.includes('#') && opacity) {
    color = hexToRgba(color, opacity / 100);
  }

  return color;
}

function renderGradient(colors: string[], opacity?: number) {
  const first = renderColor(colors[0], opacity);
  const second = renderColor(colors[1], opacity);

  return `linear-gradient(180deg, ${first} 0%, ${second} 100%)`;
}

export const renderBackgroundStyles = (background: BackgroundType, opacity?: number): string => {
  let color = background.value;

  switch (background.type) {
    case 'color':
      if (color.includes('#') && opacity !== undefined) {
        color = hexToRgba(background.value, opacity / 100);
      } else if (opacity !== undefined) {
        const parsed = parseColor(background.value);
        return `rgba(${parsed.rgb[0]}, ${parsed.rgb[1]}, ${parsed.rgb[2]}, ${opacity / 100})`;
      }
      return color as string;
    case 'gradient':
      return `linear-gradient(180deg, ${background.value[0]} 0%, ${background.value[1]} 100%)`;
    case 'image':
      return `center / cover url("${background.value}")`;
    default:
      return 'transparent';
  }
};

export const renderColorFromRgba = (color: string) => {
  if (color.includes('rgba')) {
    return rgb2hex(color).hex;
  }

  return color;
};

export const roundToPercent = (value?: number) => (value ? Math.round(value * 100) : 0);

export const getChangedOpacityColor = (color: string, opacity: number) => {
  const parsedColor = parseColor(color);
  const newColor = `rgba(${parsedColor.rgba[0]}, ${parsedColor.rgba[1]}, ${parsedColor.rgba[2]}, ${
    opacity / 100 > 1 ? 1 : opacity / 100
  })`;

  return newColor;
};

export const getOpacityFromColor = (color: string) => {
  const parsed = parseColor(color);

  return Math.round(parsed.rgba[parsed.rgba.length - 1] * 100);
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
  opacity
}: {
  color: BorderType;
  opacity?: number;
}): React.CSSProperties {
  switch (color.type) {
    case 'color':
      return {
        color: color.value
      };
    case 'gradient':
      return {
        background: renderGradient(color.value, opacity)
      };
    default:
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
    ? Math.round((elementSize * +position.width) / positionLimits?.minWidth)
    : elementSize;

export const calculateElementSizeByHeight = (
  position: WidgetPositionType,
  positionLimits: WidgetPositionLimitsType,
  elementSize: number
) =>
  positionLimits.minHeight
    ? Math.round((elementSize * position.height) / positionLimits?.minHeight)
    : elementSize;
