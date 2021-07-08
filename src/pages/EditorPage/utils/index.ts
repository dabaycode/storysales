import hexToRgba from 'hex-to-rgba';
import { BackgroundType } from '@pages';

export const renderBackgroundStyles = (background: BackgroundType, opacity?: number): string => {
  switch (background.type) {
    case 'color':
      return opacity ? hexToRgba(background.value, opacity / 100) : background.value;
    case 'gradient':
      return `linear-gradient(180deg, ${background.value[0]} 0%, ${background.value[1]} 100%)`;
    case 'image':
      return `center / cover url("${background.value}")`;
    default:
      return 'transparent';
  }
};
