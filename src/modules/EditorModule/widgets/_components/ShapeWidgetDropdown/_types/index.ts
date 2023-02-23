import { BorderType } from '@storysdk/react';
import { BackgroundType } from '../../ColorPicker';

export type ShapeWidgetParamsType = {
  fillColor: BackgroundType;
  fillBorderRadius?: number;
  fillOpacity: number;
  strokeThickness: number;
  widgetOpacity: number;
  strokeColor: BorderType;
  strokeOpacity: number;
  hasBorder: boolean;
};

export type ShapeWidgetChangeParamsType = (params: ShapeWidgetParamsType) => void;
