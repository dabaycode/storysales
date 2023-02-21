import { DEFAULT_WIDGET_PARAMS } from '@features/consts';
import { AnyAction, ThunkDispatch } from '@reduxjs/toolkit';
import { RootState } from '@store';
import { WidgetObjectType, WidgetsTypes } from '@storysdk/react';
import { storiesSlice } from '../storiesSlice';
import { WidgetContentType } from '../types';
import { getScalableValue } from './calculateWidgetsValues';
import StoryWidgetFactory from './StoryWidgetFactory';

const storyWidgetFactory = new StoryWidgetFactory();

export const createObjectWithPosition = (
  dispatch: ThunkDispatch<RootState, void, AnyAction>,
  type: WidgetsTypes,
  position?: Partial<WidgetObjectType['position']>,
  originPosition?: Partial<WidgetObjectType['position']['origin']>,
  recentFont?: string,
  content?: Partial<WidgetContentType>,
  nextStoryId?: string
) => (e: React.MouseEvent<HTMLButtonElement>) => {
  dispatch(
    storiesSlice.actions.addStoryWidget(
      storyWidgetFactory.makeWithPosition(
        type,
        {
          rotate: 0,
          x: getScalableValue(DEFAULT_WIDGET_PARAMS.x),
          y: getScalableValue(DEFAULT_WIDGET_PARAMS.y),
          width: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
          height: getScalableValue(DEFAULT_WIDGET_PARAMS.height),
          realWidth: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
          realHeight: getScalableValue(DEFAULT_WIDGET_PARAMS.height),
          origin: {
            x: getScalableValue(DEFAULT_WIDGET_PARAMS.x),
            y: getScalableValue(DEFAULT_WIDGET_PARAMS.y),
            width: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
            height: getScalableValue(DEFAULT_WIDGET_PARAMS.height),
            ...originPosition
          },
          ...position
        },
        recentFont,
        content,
        nextStoryId
      )
    )
  );
  e.currentTarget.blur();
};
