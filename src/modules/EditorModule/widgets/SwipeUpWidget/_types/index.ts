import { BorderType } from '@features';
import { MaterialIconValueType } from '@components/MaterialIcon/_types';

export type SwipeUpWidgetParamsType = {
  text: string;
  opacity: number;
  fontFamily: string;
  fontStyle: string;
  fontSize: number;
  color: BorderType;
  url: string;
  icon: MaterialIconValueType;
};
