import React from 'react';
import { Widget, StoryObjectType, WidgetPositionType, WidgetPositionLimitsType } from '@features';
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
  QuizMultipleAnswerWidgetControl,
  QuizMultipleAnswerWithImageWidgetControl,
  QuizOneAnswerWidgetControl,
  QuizRateWidgetControl,
  TalkAboutWidgetControl,
  TimerWidgetControl
} from '@modules';
import { EmojiReactionWidgetControl } from '@modules/EditorModule/widgets/EmojiReactionWidget';
import { QuizOpenAnswerWidgetControl } from '@modules/EditorModule/widgets/QuizOpenAnswerWidget';

export function renderWidgetControl(
  content: Widget['content'],
  position?: WidgetPositionType,
  positionLimits?: WidgetPositionLimitsType
) {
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
      return (
        <SliderWidgetControl
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case StoryObjectType.QUESTION:
      return (
        <QuestionWidgetControl
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case StoryObjectType.CLICK_ME:
      return <ClickMeWidgetControl params={content.params} />;
    case StoryObjectType.TALK_ABOUT:
      return (
        <TalkAboutWidgetControl
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case StoryObjectType.EMOJI_REACTION:
      return (
        <EmojiReactionWidgetControl
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case StoryObjectType.TIMER:
      return (
        <TimerWidgetControl
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case StoryObjectType.CHOOSE_ANSWER:
      return (
        <ChooseAnswerControl
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case StoryObjectType.GIPHY:
      return <GiphyWidgetControl params={content.params} />;
    case StoryObjectType.QUIZ_ONE_ANSWER:
      return (
        <QuizOneAnswerWidgetControl
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case StoryObjectType.QUIZ_MULTIPLE_ANSWERS:
      return (
        <QuizMultipleAnswerWidgetControl
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE:
      return (
        <QuizMultipleAnswerWithImageWidgetControl
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case StoryObjectType.QUIZ_OPEN_ANSWER:
      return (
        <QuizOpenAnswerWidgetControl
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case StoryObjectType.QUIZ_RATE:
      return (
        <QuizRateWidgetControl
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    default:
      throw new Error('Unknown widget');
  }
}
