import React from 'react';
import {
  QuestionWidget,
  SliderWidget,
  TalkAboutWidgetControl,
  ChooseAnswerControl,
  QuizOneAnswerWidgetControl,
  QuizMultipleAnswerWidgetControl,
  QuizMultipleAnswerWithImageWidgetControl,
  QuizRateWidgetControl
} from '@modules';
import { RootState, useAppDispatch } from '@store';
import { StoryObjectType, getScalableValue, createObjectWithPosition } from '@features';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { nanoid } from 'nanoid';
import { QuizOpenAnswerWidgetControl } from '@modules/EditorModule/widgets/QuizOpenAnswerWidget';
import { EmojiReactionWidgetControl } from '../../../../../widgets/EmojiReactionWidget';
import { WidgetItem, WidgetList } from './WidgetList/WidgetList';
import { WIDGET_PARAMS } from './consts';

export const EditorWidgetsTab = () => {
  const dispatch = useAppDispatch();

  const { t } = useTranslation();
  const recentFont = useSelector((store: RootState) => store.fonts.recentFont);

  return (
    <WidgetList>
      <WidgetItem
        onClick={createObjectWithPosition(
          dispatch,
          StoryObjectType.SLIDER,
          {
            x: WIDGET_PARAMS[StoryObjectType.SLIDER].x,
            y: WIDGET_PARAMS[StoryObjectType.SLIDER].y,
            width: WIDGET_PARAMS[StoryObjectType.SLIDER].width,
            height: WIDGET_PARAMS[StoryObjectType.SLIDER].height,
            realWidth: WIDGET_PARAMS[StoryObjectType.SLIDER].width,
            realHeight: WIDGET_PARAMS[StoryObjectType.SLIDER].height
          },
          {
            width: WIDGET_PARAMS[StoryObjectType.SLIDER].width,
            height: WIDGET_PARAMS[StoryObjectType.SLIDER].height
          },
          recentFont
        )}
      >
        <SliderWidget
          params={{
            color: 'white',
            emoji: { name: 'smile', unicode: '1f604' },
            value: 50,
            text: t('editor.widgets.howAreYou')
          }}
          onChangeParams={() => undefined}
        />
      </WidgetItem>
      <WidgetItem
        onClick={createObjectWithPosition(
          dispatch,
          StoryObjectType.QUESTION,
          {
            x: WIDGET_PARAMS[StoryObjectType.QUESTION].x,
            y: WIDGET_PARAMS[StoryObjectType.QUESTION].y,
            width: WIDGET_PARAMS[StoryObjectType.QUESTION].width,
            height: WIDGET_PARAMS[StoryObjectType.QUESTION].height,
            realWidth: WIDGET_PARAMS[StoryObjectType.QUESTION].width,
            realHeight: WIDGET_PARAMS[StoryObjectType.QUESTION].height
          },
          {
            width: WIDGET_PARAMS[StoryObjectType.QUESTION].width,
            height: WIDGET_PARAMS[StoryObjectType.QUESTION].height
          },
          recentFont
        )}
      >
        <QuestionWidget
          isReadOnly
          params={{
            question: t('editor.widgets.howAreYou'),
            confirm: t('form.yes'),
            decline: t('form.no'),
            color: '#ffffff',
            isTitleHidden: false
          }}
          onChange={() => undefined}
          onChangeParams={() => undefined}
        />
      </WidgetItem>
      <WidgetItem
        onClick={createObjectWithPosition(
          dispatch,
          StoryObjectType.TALK_ABOUT,
          {
            x: WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].x,
            y: WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].y,
            width: WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].width,
            height: WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].height,
            realWidth: WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].width,
            realHeight: WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].height
          },
          {
            width: WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].width,
            height: WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].height
          },
          recentFont
        )}
      >
        <TalkAboutWidgetControl
          params={{
            text: t('editor.widgets.talkAbout'),
            image: null,
            color: 'white',
            isTitleHidden: false,
            fontFamily: 'Roboto',
            fontParams: { style: 'normal', weight: 400 },
            fontColor: { type: 'color', value: '#000000' }
          }}
        />
      </WidgetItem>
      <WidgetItem
        onClick={createObjectWithPosition(
          dispatch,
          StoryObjectType.EMOJI_REACTION,
          {
            width: 'auto',
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.EMOJI_REACTION].height),
            realWidth: getScalableValue(WIDGET_PARAMS[StoryObjectType.EMOJI_REACTION].width),
            realHeight: getScalableValue(WIDGET_PARAMS[StoryObjectType.EMOJI_REACTION].height)
          },
          {
            width: getScalableValue(WIDGET_PARAMS[StoryObjectType.EMOJI_REACTION].width),
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.EMOJI_REACTION].height)
          },
          recentFont
        )}
      >
        <EmojiReactionWidgetControl
          params={{
            color: 'white',
            emoji: [
              { name: 'smile', unicode: '1f604' },
              { name: 'thumbsup', unicode: '1f44d' },
              { name: 'fire', unicode: '1f525' }
            ]
          }}
        />
      </WidgetItem>
      {/* <WidgetItem
        onClick={createObject(StoryObjectType.TIMER, {
          width: getScalableValue(196),
          height: 119,
          realWidth: getScalableValue(196),
          realHeight: 119
        })}
      >
        <TimerWidgetControl
          params={{
            time: DateTime.now().toUTC().toMillis(),
            text: 'Timer',
            color: 'white'
          }}
        />
      </WidgetItem> */}
      <WidgetItem
        onClick={createObjectWithPosition(
          dispatch,
          StoryObjectType.CHOOSE_ANSWER,
          {
            x: WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].x,
            y: WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].y,
            width: WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].width,
            height: WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].height,
            realWidth: WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].width,
            realHeight: WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].height
          },

          {
            width: WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].width,
            height: WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].height
          },
          recentFont
        )}
      >
        <ChooseAnswerControl
          params={{
            text: t('editor.widgets.chooseAnswer'),
            color: 'black',
            markCorrectAnswer: false,
            answers: [
              { id: 'A', title: t('editor.widgets.answers.answer1') },
              { id: 'B', title: t('editor.widgets.answers.answer2') }
            ],
            correct: 'A',
            isTitleHidden: false
          }}
        />
      </WidgetItem>
      <WidgetItem
        isFilled
        onClick={createObjectWithPosition(
          dispatch,
          StoryObjectType.QUIZ_ONE_ANSWER,
          {
            x: WIDGET_PARAMS[StoryObjectType.QUIZ_ONE_ANSWER].x,
            y: WIDGET_PARAMS[StoryObjectType.QUIZ_ONE_ANSWER].y,
            width: WIDGET_PARAMS[StoryObjectType.QUIZ_ONE_ANSWER].width,
            height: WIDGET_PARAMS[StoryObjectType.QUIZ_ONE_ANSWER].height,
            realWidth: WIDGET_PARAMS[StoryObjectType.QUIZ_ONE_ANSWER].width,
            realHeight: WIDGET_PARAMS[StoryObjectType.QUIZ_ONE_ANSWER].height
          },
          {
            width: WIDGET_PARAMS[StoryObjectType.QUIZ_ONE_ANSWER].width,
            height: WIDGET_PARAMS[StoryObjectType.QUIZ_ONE_ANSWER].height
          },
          recentFont
        )}
      >
        <QuizOneAnswerWidgetControl
          params={{
            title: t('editor.widgets.quizOneAnswer'),
            answers: [
              {
                id: 'A',
                emoji: { name: 'smile', unicode: '1f604' },
                title: t('editor.widgets.answers.answer1')
              },
              {
                id: 'B',
                emoji: { name: 'smile', unicode: '1f604' },
                title: t('editor.widgets.answers.answer2')
              }
            ],
            isTitleHidden: false
          }}
        />
      </WidgetItem>
      <WidgetItem
        isFilled
        onClick={createObjectWithPosition(
          dispatch,
          StoryObjectType.QUIZ_MULTIPLE_ANSWERS,
          {
            x: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWERS].x,
            y: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWERS].y,
            width: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWERS].width,
            height: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWERS].height,
            realWidth: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWERS].width,
            realHeight: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWERS].height
          },
          {
            width: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWERS].width,
            height: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWERS].height
          },
          recentFont
        )}
      >
        <QuizMultipleAnswerWidgetControl
          params={{
            title: t('editor.widgets.quizMultipleAnswer'),
            answers: [
              {
                id: 'A',
                emoji: { name: 'smile', unicode: '1f604' },
                title: t('editor.widgets.answers.answer1')
              },
              {
                id: 'B',
                emoji: { name: 'smile', unicode: '1f604' },
                title: t('editor.widgets.answers.answer2')
              }
            ],
            isTitleHidden: false
          }}
        />
      </WidgetItem>
      <WidgetItem
        isFilled
        onClick={createObjectWithPosition(
          dispatch,
          StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE,
          {
            x: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE].x,
            y: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE].y,
            width: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE].width,
            height: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE].height,
            realWidth: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE].width,
            realHeight: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE].height
          },
          {
            width: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE].width,
            height: WIDGET_PARAMS[StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE].height
          },
          recentFont
        )}
      >
        <QuizMultipleAnswerWithImageWidgetControl
          params={{
            title: t('editor.widgets.quizMultipleAnswerWithImage'),
            answers: [
              {
                id: nanoid(),
                title: t('editor.widgets.answers.answer1')
              },
              {
                id: nanoid(),
                title: t('editor.widgets.answers.answer2')
              }
            ],
            isTitleHidden: false
          }}
        />
      </WidgetItem>
      <WidgetItem
        isFilled
        onClick={createObjectWithPosition(
          dispatch,
          StoryObjectType.QUIZ_OPEN_ANSWER,
          {
            x: WIDGET_PARAMS[StoryObjectType.QUIZ_OPEN_ANSWER].x,
            y: WIDGET_PARAMS[StoryObjectType.QUIZ_OPEN_ANSWER].y,
            width: WIDGET_PARAMS[StoryObjectType.QUIZ_OPEN_ANSWER].width,
            height: WIDGET_PARAMS[StoryObjectType.QUIZ_OPEN_ANSWER].height,
            realWidth: WIDGET_PARAMS[StoryObjectType.QUIZ_OPEN_ANSWER].width,
            realHeight: WIDGET_PARAMS[StoryObjectType.QUIZ_OPEN_ANSWER].height
          },
          {
            width: WIDGET_PARAMS[StoryObjectType.QUIZ_OPEN_ANSWER].width,
            height: WIDGET_PARAMS[StoryObjectType.QUIZ_OPEN_ANSWER].height
          },
          recentFont
        )}
      >
        <QuizOpenAnswerWidgetControl
          params={{
            title: t('editor.widgets.quizOpenAnswer'),
            isTitleHidden: false
          }}
        />
      </WidgetItem>
      <WidgetItem
        isFilled
        onClick={createObjectWithPosition(
          dispatch,
          StoryObjectType.QUIZ_RATE,
          {
            x: WIDGET_PARAMS[StoryObjectType.QUIZ_RATE].x,
            y: WIDGET_PARAMS[StoryObjectType.QUIZ_RATE].y,
            width: WIDGET_PARAMS[StoryObjectType.QUIZ_RATE].width,
            height: WIDGET_PARAMS[StoryObjectType.QUIZ_RATE].height,
            realWidth: WIDGET_PARAMS[StoryObjectType.QUIZ_RATE].width,
            realHeight: WIDGET_PARAMS[StoryObjectType.QUIZ_RATE].height
          },
          {
            width: WIDGET_PARAMS[StoryObjectType.QUIZ_RATE].width,
            height: WIDGET_PARAMS[StoryObjectType.QUIZ_RATE].height
          },
          recentFont
        )}
      >
        <QuizRateWidgetControl
          params={{
            title: t('editor.widgets.quizRate'),
            isTitleHidden: false,
            storeLinks: {
              ios: '',
              android: '',
              web: '',
              reactNative: ''
            }
          }}
        />
      </WidgetItem>
    </WidgetList>
  );
};
