import { BorderType, FontParamsType } from '@features';

export interface TalkAboutWidgetParamsType {
  text: string;
  fontFamily: string;
  fontParams: FontParamsType;
  fontColor: BorderType;
  image: string | null;
  color: string;
  isTitleHidden: boolean;
}
