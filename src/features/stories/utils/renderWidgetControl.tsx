import React from 'react';
import {
  ClickMeWidget,
  EllipseWidget,
  EmojiReactionWidget,
  QuestionWidget,
  RectangleWidget,
  SliderWidget,
  SwipeUpWidget,
  TalkAboutWidget,
  TimerWidget,
  ChooseAnswerWidget,
  QuizOneAnswerWidget,
  QuizMultipleAnswerWidget,
  QuizMultipleAnswerWithImageWidget,
  QuizOpenAnswerWidget,
  QuizRateWidget,
  GiphyWidget,
  ImageWidget,
  VideoWidget,
  LinkWidget
} from '@storysdk/react';
import {
  WidgetsTypes,
  WidgetPositionType,
  WidgetPositionLimitsType,
  WidgetObjectType,
  ChooseAnswerWidgetElemetsType,
  EmojiReactionWidgetElemetsType,
  QuestionWidgetElementsType,
  QuizMultipleAnswerWidgetElementsType,
  QuizOneAnswerWidgetElementsType,
  QuizMultipleAnswerWidgetWithImageElementsType,
  QuizOpenAnswerWidgetElementsType,
  QuizRateWidgetElementsType,
  SliderWidgetElementsType,
  TalkAboutElementsType
} from '@storysdk/types';
import { TextWidgetInput } from '@modules';

export const renderWidgetControl = ({
  content,
  position,
  positionLimits,
  elementsSize,
  isEditWidgetMode,
  handleChangheWidgetContent,
  widgetId = 'default-id',
  storyId = 'default-story-id'
}: {
  content: WidgetObjectType['content'];
  position?: WidgetPositionType;
  positionLimits?: WidgetPositionLimitsType;
  elementsSize?: WidgetPositionType['elementsSize'];
  isEditWidgetMode?: boolean;
  handleChangheWidgetContent?: (payload: WidgetObjectType['content']['params']) => void;
  widgetId?: string;
  storyId?: string;
}) => {
  switch (content.type) {
    case WidgetsTypes.RECTANGLE:
      return <RectangleWidget params={content.params} />;
    case WidgetsTypes.ELLIPSE:
      return <EllipseWidget params={content.params} />;
    case WidgetsTypes.TEXT:
      return (
        <TextWidgetInput
          handleChangheWidgetContent={handleChangheWidgetContent}
          isEditWidgetMode={isEditWidgetMode}
          params={content.params}
        />
      );
    case WidgetsTypes.SWIPE_UP:
      return <SwipeUpWidget isReadOnly params={content.params} />;
    case WidgetsTypes.SLIDER:
      return (
        <SliderWidget
          elementsSize={elementsSize as SliderWidgetElementsType}
          id={widgetId}
          isReadOnly
          params={content.params}
          storyId={storyId}
        />
      );
    case WidgetsTypes.QUESTION:
      return (
        <QuestionWidget
          elementsSize={elementsSize as QuestionWidgetElementsType}
          id={widgetId}
          isReadOnly
          params={content.params}
        />
      );
    case WidgetsTypes.IMAGE:
      return <ImageWidget params={content.params} />;
    case WidgetsTypes.VIDEO:
      return <VideoWidget isAutoplay isDisplaying isMuted isVideoPlaying params={content.params} />;
    case WidgetsTypes.CLICK_ME:
      return <ClickMeWidget isReadOnly params={content.params} />;
    case WidgetsTypes.LINK:
      return <LinkWidget isReadOnly params={content.params} />;
    case WidgetsTypes.TALK_ABOUT:
      return (
        <TalkAboutWidget
          elementsSize={elementsSize as TalkAboutElementsType}
          id={widgetId}
          isReadOnly
          params={content.params}
        />
      );
    case WidgetsTypes.EMOJI_REACTION:
      return (
        <EmojiReactionWidget
          elementsSize={elementsSize as EmojiReactionWidgetElemetsType}
          id={widgetId}
          isReadOnly
          params={content.params}
        />
      );
    case WidgetsTypes.TIMER:
      return (
        <TimerWidget params={content.params} position={position} positionLimits={positionLimits} />
      );
    case WidgetsTypes.CHOOSE_ANSWER:
      return (
        <ChooseAnswerWidget
          elementsSize={elementsSize as ChooseAnswerWidgetElemetsType}
          id={widgetId}
          isReadOnly
          params={content.params}
        />
      );
    case WidgetsTypes.GIPHY:
      return <GiphyWidget params={content.params} />;
    case WidgetsTypes.QUIZ_ONE_ANSWER:
      return (
        <QuizOneAnswerWidget
          elementsSize={elementsSize as QuizOneAnswerWidgetElementsType}
          id={widgetId}
          isReadOnly
          params={content.params}
        />
      );
    case WidgetsTypes.QUIZ_MULTIPLE_ANSWERS:
      return (
        <QuizMultipleAnswerWidget
          elementsSize={elementsSize as QuizMultipleAnswerWidgetElementsType}
          id={widgetId}
          isReadOnly
          params={content.params}
        />
      );
    case WidgetsTypes.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE:
      return (
        <QuizMultipleAnswerWithImageWidget
          elementsSize={elementsSize as QuizMultipleAnswerWidgetWithImageElementsType}
          id={widgetId}
          isReadOnly
          params={content.params}
        />
      );
    case WidgetsTypes.QUIZ_OPEN_ANSWER:
      return (
        <QuizOpenAnswerWidget
          elementsSize={elementsSize as QuizOpenAnswerWidgetElementsType}
          id={widgetId}
          isReadOnly
          params={content.params}
        />
      );
    case WidgetsTypes.QUIZ_RATE:
      return (
        <QuizRateWidget
          elementsSize={elementsSize as QuizRateWidgetElementsType}
          id={widgetId}
          isReadOnly
          params={content.params}
        />
      );
    default:
      throw new Error('Unknown widget');
  }
};
