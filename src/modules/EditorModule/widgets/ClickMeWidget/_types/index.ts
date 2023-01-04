import { BackgroundType } from '@modules';
import { BorderType, FontParamsType } from '@features';
import { MaterialIconValueType } from '@components/MaterialIcon/_types';

export interface ClickMeWidgetParamsType {
  fontFamily: string;
  fontSize: number;
  fontParams: FontParamsType;
  iconSize: number;
  opacity: number;
  color: BorderType;
  text: string;
  icon: MaterialIconValueType;
  url?: string;
  actionType: 'link' | 'story';
  storyId?: string;
  borderRadius: number;
  backgroundColor: BackgroundType;
  hasBorder: boolean;
  hasIcon: boolean;
  borderWidth: number;
  borderColor: BorderType;
  borderOpacity: number;
}
