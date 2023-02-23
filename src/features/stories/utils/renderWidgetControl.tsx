import React from 'react';
import {
  WidgetsTypes,
  WidgetPositionType,
  WidgetPositionLimitsType,
  ClickMeWidget,
  EllipseWidget,
  EmojiReactionWidget,
  QuestionWidget,
  RectangleWidget,
  SliderWidget,
  SwipeUpWidget,
  TalkAboutWidget,
  TextWidget,
  TimerWidget,
  ChooseAnswerWidget,
  QuizOneAnswerWidget,
  QuizMultipleAnswerWidget,
  QuizMultipleAnswerWithImageWidget,
  QuizOpenAnswerWidget,
  QuizRateWidget,
  GiphyWidget,
  WidgetObjectType
} from '@storysdk/react';

export function renderWidgetControl(
  content: WidgetObjectType['content'],
  position?: WidgetPositionType,
  positionLimits?: WidgetPositionLimitsType
) {
  switch (content.type) {
    case WidgetsTypes.RECTANGLE:
      return <RectangleWidget params={content.params} />;
    case WidgetsTypes.ELLIPSE:
      return <EllipseWidget params={content.params} />;
    case WidgetsTypes.TEXT:
      return <TextWidget params={content.params} />;
    case WidgetsTypes.SWIPE_UP:
      return <SwipeUpWidget isReadOnly params={content.params} />;
    case WidgetsTypes.SLIDER:
      return (
        <SliderWidget
          isReadOnly
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case WidgetsTypes.QUESTION:
      return (
        <QuestionWidget
          isReadOnly
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case WidgetsTypes.CLICK_ME:
      return <ClickMeWidget isReadOnly params={content.params} />;
    case WidgetsTypes.TALK_ABOUT:
      return (
        <TalkAboutWidget
          isReadOnly
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case WidgetsTypes.EMOJI_REACTION:
      return (
        <EmojiReactionWidget
          isReadOnly
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case WidgetsTypes.TIMER:
      return (
        <TimerWidget params={content.params} position={position} positionLimits={positionLimits} />
      );
    case WidgetsTypes.CHOOSE_ANSWER:
      return (
        <ChooseAnswerWidget
          isReadOnly
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case WidgetsTypes.GIPHY:
      return <GiphyWidget params={content.params} />;
    case WidgetsTypes.QUIZ_ONE_ANSWER:
      return (
        <QuizOneAnswerWidget
          isReadOnly
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case WidgetsTypes.QUIZ_MULTIPLE_ANSWERS:
      return (
        <QuizMultipleAnswerWidget
          isReadOnly
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case WidgetsTypes.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE:
      return (
        <QuizMultipleAnswerWithImageWidget
          isReadOnly
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case WidgetsTypes.QUIZ_OPEN_ANSWER:
      return (
        <QuizOpenAnswerWidget
          isReadOnly
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    case WidgetsTypes.QUIZ_RATE:
      return (
        <QuizRateWidget
          isReadOnly
          params={content.params}
          position={position}
          positionLimits={positionLimits}
        />
      );
    default:
      throw new Error('Unknown widget');
  }
}
