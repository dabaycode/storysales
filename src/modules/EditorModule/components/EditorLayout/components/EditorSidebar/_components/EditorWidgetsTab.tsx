import React from 'react';
import {
  QuestionWidget,
  ReadOnlyWidgetControl,
  SliderWidget,
  SwipeUpIcon,
  ClickMeWidgetControl,
  TalkAboutWidgetControl,
  ChooseAnswerControl,
  QuizOneAnswerWidgetControl,
  QuizMultipleAnswerWidgetControl,
  QuizMultipleAnswerWithImageWidgetControl,
  QuizRateWidgetControl
} from '@modules';
import { RootState, useAppDispatch } from '@store';
import {
  storiesSlice,
  StoryObjectType,
  Widget,
  getScalableValue,
  DEFAULT_WIDGET_PARAMS
} from '@features';
import StoryWidgetFactory from '@features/stories/utils/StoryWidgetFactory';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { nanoid } from 'nanoid';
import { QuizOpenAnswerWidgetControl } from '@modules/EditorModule/widgets/QuizOpenAnswerWidget';
import { EmojiReactionWidgetControl } from '../../../../../widgets/EmojiReactionWidget';
import { WidgetItem, WidgetList } from './WidgetList/WidgetList';
import { WIDGET_PARAMS } from './consts';

const storyWidgetFactory = new StoryWidgetFactory();

export const EditorWidgetsTab = () => {
  const dispatch = useAppDispatch();

  const { t } = useTranslation();
  const recentFont = useSelector((store: RootState) => store.fonts.recentFont);

  const createObject = (
    type: StoryObjectType,
    position: Partial<Widget['position']>,
    originPosition?: Partial<Widget['position']['origin']>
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
          recentFont
        )
      )
    );
    e.currentTarget.blur();
  };

  return (
    <WidgetList>
      <WidgetItem
        onClick={createObject(
          StoryObjectType.SWIPE_UP,
          {
            width: getScalableValue(WIDGET_PARAMS[StoryObjectType.SWIPE_UP].width),
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.SWIPE_UP].height),
            realWidth: getScalableValue(WIDGET_PARAMS[StoryObjectType.SWIPE_UP].width),
            realHeight: getScalableValue(WIDGET_PARAMS[StoryObjectType.SWIPE_UP].height)
          },
          {
            width: getScalableValue(WIDGET_PARAMS[StoryObjectType.SWIPE_UP].width),
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.SWIPE_UP].height)
          }
        )}
      >
        <ReadOnlyWidgetControl icon={SwipeUpIcon} isVertical text={t('editor.widgets.swipeUp')} />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(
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
          }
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
        onClick={createObject(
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
          }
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
        onClick={createObject(
          StoryObjectType.CLICK_ME,
          {
            x: WIDGET_PARAMS[StoryObjectType.CLICK_ME].x,
            y: WIDGET_PARAMS[StoryObjectType.CLICK_ME].y,
            width: WIDGET_PARAMS[StoryObjectType.CLICK_ME].width,
            height: WIDGET_PARAMS[StoryObjectType.CLICK_ME].height,
            realWidth: WIDGET_PARAMS[StoryObjectType.CLICK_ME].width,
            realHeight: WIDGET_PARAMS[StoryObjectType.CLICK_ME].height
          },
          {
            width: WIDGET_PARAMS[StoryObjectType.CLICK_ME].width,
            height: WIDGET_PARAMS[StoryObjectType.CLICK_ME].height
          }
        )}
      >
        <ClickMeWidgetControl
          params={{
            text: t('editor.widgets.clickMe'),
            actionType: 'link',
            fontFamily: 'Roboto',
            fontSize: 16,
            iconSize: 18,
            color: { type: 'color', value: '#ffffff' },
            fontParams: { style: 'normal', weight: 400 },
            opacity: 100,
            borderOpacity: 100,
            borderRadius: 50,
            backgroundColor: { type: 'color', value: '#9D09E3' },
            borderWidth: 2,
            borderColor: { type: 'color', value: '#ffffff' },
            hasBorder: false,
            hasIcon: true,
            url: '',
            icon: {
              name: 'ShareLineIcon'
            }
          }}
        />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(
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
          }
        )}
      >
        <TalkAboutWidgetControl
          params={{
            text: t('editor.widgets.talkAbout'),
            image: null,
            color: 'white',
            isTitleHidden: false
          }}
        />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(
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
          }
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
        onClick={createObject(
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
          }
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
        onClick={createObject(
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
          }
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
        onClick={createObject(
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
          }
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
        onClick={createObject(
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
          }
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
        onClick={createObject(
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
          }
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
        onClick={createObject(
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
          }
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
