import { BorderType } from '@features';

export type TextWidgetParamsType = {
  text: string;
  fontSize: number;
  fontFamily: string;
  fontStyle: string;
  align: 'left' | 'center' | 'right';
  color: BorderType;
  withFill: boolean;
  opacity: number;
};
