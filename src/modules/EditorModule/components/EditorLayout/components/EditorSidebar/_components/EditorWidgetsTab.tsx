import React from 'react';
import {
  QuestionWidget,
  ReadOnlyWidgetControl,
  SliderWidget,
  SwipeUpIcon,
  ClickMeWidgetControl,
  TalkAboutWidgetControl,
  ChooseAnswerControl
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
import { EmojiReactionWidgetControl } from '../../../../../widgets/EmojiReactionWidget';
import { WidgetItem, WidgetList } from './WidgetList/WidgetList';
import { DEFAULT_WIDGET_ZINDEX, WIDGET_PARAMS } from './consts';

const storyWidgetFactory = new StoryWidgetFactory();

export const EditorWidgetsTab = () => {
  const dispatch = useAppDispatch();

  const { t } = useTranslation();
  const recentFont = useSelector((store: RootState) => store.fonts.recentFont);
  const selectedStoryId = useSelector(
    (store: RootState) => store.stories.editor.selectedStoryId ?? ''
  );
  const selectedStoryWidgets = useSelector(
    (store: RootState) => store.stories.stories[selectedStoryId]?.widgets
  );

  const lastZIndex = +selectedStoryWidgets?.reduce(
    (previousValue, currentValue) => {
      if (previousValue.position.zIndex > currentValue.position.zIndex) {
        return previousValue;
      }

      return currentValue;
    },
    {
      position: {
        zIndex: DEFAULT_WIDGET_ZINDEX
      }
    }
  ).position.zIndex;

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
            zIndex: lastZIndex + 1,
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
            width: getScalableValue(WIDGET_PARAMS[StoryObjectType.SLIDER].width),
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.SLIDER].height),
            realWidth: getScalableValue(WIDGET_PARAMS[StoryObjectType.SLIDER].width),
            realHeight: getScalableValue(WIDGET_PARAMS[StoryObjectType.SLIDER].height)
          },
          {
            width: getScalableValue(WIDGET_PARAMS[StoryObjectType.SLIDER].width),
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.SLIDER].height)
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
            width: getScalableValue(WIDGET_PARAMS[StoryObjectType.QUESTION].width),
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.QUESTION].height),
            realWidth: getScalableValue(WIDGET_PARAMS[StoryObjectType.QUESTION].width),
            realHeight: getScalableValue(WIDGET_PARAMS[StoryObjectType.QUESTION].height)
          },
          {
            width: getScalableValue(WIDGET_PARAMS[StoryObjectType.QUESTION].width),
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.QUESTION].height)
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
            width: getScalableValue(WIDGET_PARAMS[StoryObjectType.CLICK_ME].width),
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.CLICK_ME].height),
            realWidth: getScalableValue(WIDGET_PARAMS[StoryObjectType.CLICK_ME].width),
            realHeight: getScalableValue(WIDGET_PARAMS[StoryObjectType.CLICK_ME].height)
          },
          {
            width: getScalableValue(WIDGET_PARAMS[StoryObjectType.CLICK_ME].width),
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.CLICK_ME].height)
          }
        )}
      >
        <ClickMeWidgetControl
          params={{
            text: t('editor.widgets.clickMe'),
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
            width: getScalableValue(WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].width),
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].height),
            realWidth: getScalableValue(WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].width),
            realHeight: getScalableValue(WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].height)
          },
          {
            width: getScalableValue(WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].width),
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].height)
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
            width: getScalableValue(WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].width),
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].height),
            realWidth: getScalableValue(WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].width),
            realHeight: getScalableValue(WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].height)
          },

          {
            width: getScalableValue(WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].width),
            height: getScalableValue(WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].height)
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
    </WidgetList>
  );
};
