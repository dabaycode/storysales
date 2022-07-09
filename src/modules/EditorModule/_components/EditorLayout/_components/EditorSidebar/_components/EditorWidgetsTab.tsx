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
import { storiesSlice, StoryObjectType, WidgetType, getScalableValue } from '@features';
import StoryWidgetFactory from '@features/stories/utils/StoryWidgetFactory';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { EmojiReactionWidgetControl } from '../../../../../widgets/EmojiReactionWidget';
import { WidgetItem, WidgetList } from './WidgetList/WidgetList';

const storyWidgetFactory = new StoryWidgetFactory();

export const EditorWidgetsTab = () => {
  const dispatch = useAppDispatch();

  const { t } = useTranslation();
  const recentFont = useSelector((store: RootState) => store.fonts).recentFont;

  const createObject = (type: StoryObjectType, position: Partial<WidgetType['position']>) => (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    dispatch(
      storiesSlice.actions.addStoryWidget(
        storyWidgetFactory.makeWithPosition(
          type,
          {
            rotate: 0,
            x: getScalableValue(100),
            y: getScalableValue(100),
            center: {
              x: getScalableValue(150),
              y: getScalableValue(150)
            },
            width: getScalableValue(100),
            height: getScalableValue(100),
            realWidth: getScalableValue(100),
            realHeight: getScalableValue(100),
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
        onClick={createObject(StoryObjectType.SWIPE_UP, {
          width: getScalableValue(100),
          height: getScalableValue(37),
          realWidth: getScalableValue(100),
          realHeight: getScalableValue(37)
        })}
      >
        <ReadOnlyWidgetControl icon={SwipeUpIcon} isVertical text={t('editor.widgets.swipeUp')} />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(StoryObjectType.SLIDER, {
          width: getScalableValue(196),
          height: getScalableValue(100),
          realWidth: getScalableValue(196),
          realHeight: getScalableValue(95)
        })}
      >
        <SliderWidget
          params={{
            color: 'white',
            emoji: { name: 'smile', unicode: '1f604' },
            value: 50,
            text: t('editor.widgets.howAreYou')
          }}
          onChange={() => {}}
          onChangeParams={() => {}}
        />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(StoryObjectType.QUESTION, {
          width: getScalableValue(196),
          height: getScalableValue(90),
          realWidth: getScalableValue(196),
          realHeight: getScalableValue(90)
        })}
      >
        <QuestionWidget
          isReadOnly
          params={{
            question: t('editor.widgets.howAreYou'),
            confirm: t('form.yes'),
            decline: t('form.no'),
            color: '#ffffff'
          }}
          onChange={() => {}}
          onChangeParams={() => {}}
        />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(StoryObjectType.CLICK_ME, {
          width: getScalableValue(196),
          height: getScalableValue(50),
          realWidth: getScalableValue(196),
          realHeight: getScalableValue(50)
        })}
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
        onClick={createObject(StoryObjectType.TALK_ABOUT, {
          width: getScalableValue(196),
          height: getScalableValue(126),
          realWidth: getScalableValue(196),
          realHeight: getScalableValue(126)
        })}
      >
        <TalkAboutWidgetControl
          params={{
            text: t('editor.widgets.talkAbout'),
            image: null,
            color: 'white'
          }}
        />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(StoryObjectType.EMOJI_REACTION, {
          width: '100%',
          height: getScalableValue(70),
          realWidth: getScalableValue(190),
          realHeight: getScalableValue(70)
        })}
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
        onClick={createObject(StoryObjectType.CHOOSE_ANSWER, {
          width: getScalableValue(196),
          height: getScalableValue(143),
          realWidth: getScalableValue(196),
          realHeight: getScalableValue(143)
        })}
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
            correct: 'A'
          }}
        />
      </WidgetItem>
    </WidgetList>
  );
};
