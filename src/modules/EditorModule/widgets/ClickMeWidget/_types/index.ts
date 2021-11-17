import { BackgroundType } from '@modules';
import { MaterialIconValueType } from '../../_components/MaterialIconsPicker/_components';

export interface ClickMeWidgetParamsType {
  fontFamily: string;
  fontSize: number;
  fontStyle: string;
  opacity: number;
  color: string;
  text: string;
  icon: MaterialIconValueType;
  url: string;
  borderRadius: number;
  backgroundColor: BackgroundType;
  hasBorder: boolean;
  hasIcon: boolean;
  borderWidth: number;
  borderColor: string;
  borderOpacity: number;
}
