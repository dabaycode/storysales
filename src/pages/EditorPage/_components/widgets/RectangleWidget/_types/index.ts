export type RectangleWidgetParamsType = {
  fillColor: string;
  fillBorderRadius: string;
  fillOpacity: string;
  strokeThickness: string;
  strokeColor: string;
  strokeOpacity: string;
};

export type RectangleWidgetChangeParamsType = (params: RectangleWidgetParamsType) => void;
