import { ShapeWidgetParamsType } from '@pages';
import { TextWidgetParamsType } from '../../../../pages/EditorPage/_components/widgets/TextWidget/_types';
import { StoryObjectType } from '../editorSlice';

export interface RectangleState {
  type: StoryObjectType.RECTANGLE;
  style: ShapeWidgetParamsType;
}

export interface EllipseState {
  type: StoryObjectType.ELLIPSE;
  style: ShapeWidgetParamsType;
}

export interface TextState {
  type: StoryObjectType.TEXT;
  style: TextWidgetParamsType;
}

export interface SwipeUpState {
  type: StoryObjectType.SWIPE_UP;
  style: {
    text: string;
    fontFamily: string;
    fontSize: string;
    color: string;
    link: string;
    icon: string;
  };
}
