import { BorderType, BackgroundType } from '@features';

export interface RectangleWidgetParamsType {
  fillColor: BackgroundType;
  fillBorderRadius?: number;
  fillOpacity: number;
  widgetOpacity: number;
  strokeThickness: number;
  strokeColor: BorderType;
  strokeOpacity: number;
  hasBorder: boolean;
}
