import { BorderType } from '@features';
import { BackgroundType } from '../../ColorPicker';

export type ShapeWidgetParamsType = {
  fillColor: BackgroundType;
  fillBorderRadius?: number;
  fillOpacity: number;
  strokeThickness: number;
  strokeColor: BorderType;
  strokeOpacity: number;
};

export type ShapeWidgetChangeParamsType = (params: ShapeWidgetParamsType) => void;
