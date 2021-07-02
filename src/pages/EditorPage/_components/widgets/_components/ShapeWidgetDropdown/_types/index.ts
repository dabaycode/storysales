export type ShapeWidgetParamsType = {
  fillColor: string;
  fillBorderRadius?: number;
  fillOpacity: number;
  strokeThickness: number;
  strokeColor: string;
  strokeOpacity: number;
};

export type ShapeWidgetChangeParamsType = (params: ShapeWidgetParamsType) => void;
