import { BorderType, BackgroundType } from '@features';

export interface EllipseWidgetParamsType {
  fillColor: BackgroundType;
  fillOpacity: number;
  strokeThickness: number;
  strokeColor: BorderType;
  strokeOpacity: number;
  widgetOpacity: number;
  hasBorder: boolean;
}
