import hexToRgba from 'hex-to-rgba';
import { BorderType, BackgroundType } from '@features';

function renderColor(color: string, opacity: number) {
  return hexToRgba(color, opacity / 100);
}

function renderGradient(colors: string[], opacity: number) {
  const first = renderColor(colors[0], opacity);
  const second = renderColor(colors[1], opacity);

  return `linear-gradient(180deg, ${first} 0%, ${second} 100%)`;
}

export const renderBackgroundStyles = (background: BackgroundType, opacity?: number): string => {
  switch (background.type) {
    case 'color':
      return opacity ? hexToRgba(background.value, opacity / 100) : background.value;
    case 'gradient':
      return `linear-gradient(180deg, ${hexToRgba(
        background.value[0],
        (opacity || 100) / 100
      )} 0%, ${hexToRgba(background.value[1], (opacity || 100) / 100)} 100%)`;
    case 'image':
      return `center / cover url("${background.value}")`;
    default:
      throw new Error('Undefined background type');
  }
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
      throw new Error('Undefined border type');
  }
}
