import React from 'react';
import { WidgetType, StoryObjectType } from '@modules/EditorModule/types';
import { RectangleWidgetControl } from '@modules/EditorModule/widgets/RectangleWidget/_components';
import { EllipseWidgetControl } from '@modules/EditorModule/widgets/EllipseWidget/_components';
import { TextWidgetControl } from '@modules/EditorModule/widgets/TextWidget/_components';
import { SwipeUpWidgetControl } from '@modules/EditorModule/widgets/SwipeUpWidget/_components';
import { SliderWidgetControl } from '@modules/EditorModule/widgets/SliderWidget/_components';
import { QuestionWidgetControl } from '@modules/EditorModule/widgets/QuestionWidget/_components';
import {
  ChooseAnswerControl,
  ClickMeWidgetControl,
  GiphyWidgetControl,
  TalkAboutWidgetControl,
  TimerWidgetControl
} from '@modules';
import { EmojiReactionWidgetControl } from '@modules/EditorModule/widgets/EmojiReactionWidget';

export function renderWidgetControl(content: WidgetType['content']) {
  switch (content.type) {
    case StoryObjectType.RECTANGLE:
      return <RectangleWidgetControl params={content.params} />;
    case StoryObjectType.ELLIPSE:
      return <EllipseWidgetControl params={content.params} />;
    case StoryObjectType.TEXT:
      return <TextWidgetControl params={content.params} />;
    case StoryObjectType.SWIPE_UP:
      return <SwipeUpWidgetControl params={content.params} />;
    case StoryObjectType.SLIDER:
      return <SliderWidgetControl params={content.params} />;
    case StoryObjectType.QUESTION:
      return <QuestionWidgetControl params={content.params} />;
    case StoryObjectType.CLICK_ME:
      return <ClickMeWidgetControl params={content.params} />;
    case StoryObjectType.TALK_ABOUT:
      return <TalkAboutWidgetControl params={content.params} />;
    case StoryObjectType.EMOJI_REACTION:
      return <EmojiReactionWidgetControl params={content.params} />;
    case StoryObjectType.TIMER:
      return <TimerWidgetControl params={content.params} />;
    case StoryObjectType.CHOOSE_ANSWER:
      return <ChooseAnswerControl params={content.params} />;
    case StoryObjectType.GIPHY:
      return <GiphyWidgetControl params={content.params} />;
    default:
      throw new Error('Unknown widget');
  }
}
