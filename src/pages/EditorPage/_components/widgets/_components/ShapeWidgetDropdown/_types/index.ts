import { BackgroundType } from '../../ColorPicker';

export type ShapeWidgetParamsType = {
  fillColor: BackgroundType;
  fillBorderRadius?: number;
  fillOpacity: number;
  strokeThickness: number;
  strokeColor: string;
  strokeOpacity: number;
};

export type ShapeWidgetChangeParamsType = (params: ShapeWidgetParamsType) => void;
