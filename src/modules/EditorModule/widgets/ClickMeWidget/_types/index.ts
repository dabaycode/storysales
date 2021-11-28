import { BackgroundType } from '@modules';
import { BorderType } from '@features';
import { MaterialIconValueType } from '@components/MaterialIcon/_types';

export interface ClickMeWidgetParamsType {
  fontFamily: string;
  fontSize: number;
  fontStyle: string;
  opacity: number;
  color: BorderType;
  text: string;
  icon: MaterialIconValueType;
  url: string;
  borderRadius: number;
  backgroundColor: BackgroundType;
  hasBorder: boolean;
  hasIcon: boolean;
  borderWidth: number;
  borderColor: BorderType;
  borderOpacity: number;
}
