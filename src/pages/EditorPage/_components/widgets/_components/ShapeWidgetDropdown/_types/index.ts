export type ShapeWidgetParamsType = {
  fillColor: string;
  fillBorderRadius?: string;
  fillOpacity: string;
  strokeThickness: string;
  strokeColor: string;
  strokeOpacity: string;
};

export type ShapeWidgetChangeParamsType = (params: ShapeWidgetParamsType) => void;
