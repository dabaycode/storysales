import { WidgetObjectType, WidgetsTypes } from '@storysdk/react';
import { Story } from '../types';

export const getStoryWithoutFrontFields = (story: Story): Story => {
  const newStory = JSON.parse(JSON.stringify(story));

  newStory.widgets = newStory.widgets.map((widget: WidgetObjectType) => {
    if (widget.content.type === WidgetsTypes.VIDEO) {
      return {
        ...widget,
        content: {
          ...widget.content,
          params: {
            ...widget.content.params,
            videoPreviewUrl: undefined
          }
        }
      };
    }

    return widget;
  });

  for (const locale in newStory.storyData) {
    if (Object.prototype.hasOwnProperty.call(newStory.storyData, locale)) {
      const newWidgets = newStory.storyData[locale].widgets.map((widget: WidgetObjectType) => {
        if (widget.content.type === WidgetsTypes.VIDEO) {
          return {
            ...widget,
            content: {
              ...widget.content,
              params: {
                ...widget.content.params,
                videoPreviewUrl: undefined
              }
            }
          };
        }

        return widget;
      });

      newStory.storyData[locale].widgets = newWidgets;
    }
  }

  return newStory;
};
