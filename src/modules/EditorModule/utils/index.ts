import hexToRgba from 'hex-to-rgba';
import { BackgroundType } from '@modules';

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
      return 'transparent';
  }
};

export function renderBorderStyles() {}
