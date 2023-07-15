import { DEFAULT_WIDGET_PARAMS } from '@features/consts';
import { AnyAction, Slice, ThunkDispatch } from '@reduxjs/toolkit';
import { RootState } from '@store';
import { WidgetObjectType, WidgetsTypes } from '@storysdk/react';
import { StoryActionType, StoryEditorAction, useStoryEditorDispatch } from '@modules';
import { Dispatch } from 'react';
import { WidgetContentType } from '../types';
import { getScalableValue } from './calculateWidgetsValues';
import StoryWidgetFactory from './StoryWidgetFactory';

const storyWidgetFactory = new StoryWidgetFactory();

export const createObjectWithPosition = (
  dispatch: Dispatch<StoryActionType> | null,
  // slice: Slice<any>,
  type: WidgetsTypes,
  position?: Partial<WidgetObjectType['position']>,
  originPosition?: Partial<WidgetObjectType['position']['origin']>,
  recentFont?: string,
  content?: Partial<WidgetContentType>,
  nextStoryId?: string
) => (e: React.MouseEvent<HTMLButtonElement>) => {
  dispatch &&
    dispatch({
      type: StoryEditorAction.ADD_STORY_WIDGET,
      payload: storyWidgetFactory.makeWithPosition(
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
          alternative: {
            x: getScalableValue(DEFAULT_WIDGET_PARAMS.x),
            y: getScalableValue(DEFAULT_WIDGET_PARAMS.y)
          },
          ...position
        },
        recentFont,
        content,
        nextStoryId
      )
    });

  // dispatch(
  //   slice.actions.addStoryWidget(
  //     storyWidgetFactory.makeWithPosition(
  //       type,
  //       {
  //         rotate: 0,
  //         x: getScalableValue(DEFAULT_WIDGET_PARAMS.x),
  //         y: getScalableValue(DEFAULT_WIDGET_PARAMS.y),
  //         width: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
  //         height: getScalableValue(DEFAULT_WIDGET_PARAMS.height),
  //         realWidth: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
  //         realHeight: getScalableValue(DEFAULT_WIDGET_PARAMS.height),
  //         origin: {
  //           x: getScalableValue(DEFAULT_WIDGET_PARAMS.x),
  //           y: getScalableValue(DEFAULT_WIDGET_PARAMS.y),
  //           width: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
  //           height: getScalableValue(DEFAULT_WIDGET_PARAMS.height),
  //           ...originPosition
  //         },
  //         ...position
  //       },
  //       recentFont,
  //       content,
  //       nextStoryId
  //     )
  //   )
  // );
  e.currentTarget.blur();
};
