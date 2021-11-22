import { IGif } from '@giphy/js-types';
import { BorderType, BackgroundType } from '@features';

export interface GiphyWidgetParamsType {
  gif: string;
  widgetOpacity: number;
  borderRadius: number;
}
