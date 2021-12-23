import { BorderType, FontParamsType } from '@features';
import { MaterialIconValueType } from '@components/MaterialIcon/_types';

export type SwipeUpWidgetParamsType = {
  text: string;
  opacity: number;
  iconSize: number;
  fontParams: FontParamsType;
  fontFamily: string;
  fontSize: number;
  color: BorderType;
  url: string;
  icon: MaterialIconValueType;
};
