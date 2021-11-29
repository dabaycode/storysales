import { BorderType, FontParamsType } from '@features';
import { BackgroundType } from '@modules';

export type TextWidgetParamsType = {
  text: string;
  fontSize: number;
  fontFamily: string;
  fontParams: FontParamsType;
  align: 'left' | 'center' | 'right';
  color: BorderType;
  backgroundColor: BackgroundType;
  withFill: boolean;
  opacity: number;
  widgetOpacity: number;
  backgroundOpacity: number;
};
