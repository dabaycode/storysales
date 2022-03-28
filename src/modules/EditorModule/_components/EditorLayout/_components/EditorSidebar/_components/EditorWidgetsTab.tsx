import React from 'react';
import {
  QuestionWidget,
  ReadOnlyWidgetControl,
  SliderWidget,
  SwipeUpIcon,
  ClickMeWidgetControl,
  TalkAboutWidgetControl,
  TimerWidgetControl,
  ChooseAnswerControl
} from '@modules';
import { useAppDispatch } from '@store';
import { storiesSlice, StoryObjectType, WidgetType } from '@features';
import StoryWidgetFactory from '@features/stories/utils/StoryWidgetFactory';
import { DateTime } from 'luxon';
import { EmojiReactionWidgetControl } from '../../../../../widgets/EmojiReactionWidget';
import { WidgetItem, WidgetList } from './WidgetList/WidgetList';

const storyWidgetFactory = new StoryWidgetFactory();

export const EditorWidgetsTab = () => {
  const dispatch = useAppDispatch();

  const createObject = (type: StoryObjectType, position: Partial<WidgetType['position']>) => (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    dispatch(
      storiesSlice.actions.addStoryWidget(
        storyWidgetFactory.makeWithPosition(type, {
          rotate: 0,
          x: 100,
          y: 100,
          width: 100,
          height: 100,
          realWidth: 100,
          realHeight: 100,
          ...position
        })
      )
    );
    e.currentTarget.blur();
  };

  return (
    <WidgetList>
      <WidgetItem
        onClick={createObject(StoryObjectType.SWIPE_UP, {
          width: 100,
          height: 37,
          realWidth: 100,
          realHeight: 37
        })}
      >
        <ReadOnlyWidgetControl icon={SwipeUpIcon} isVertical text="Swipe up" />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(StoryObjectType.SLIDER, {
          width: 196,
          height: 100,
          realWidth: 196,
          realHeight: 95
        })}
      >
        <SliderWidget
          params={{
            color: 'white',
            emoji: { name: 'smile', unicode: '1f604' },
            value: 50,
            text: 'How are you?'
          }}
          onChange={() => {}}
          onChangeParams={() => {}}
        />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(StoryObjectType.QUESTION, {
          width: 196,
          height: 90,
          realWidth: 196,
          realHeight: 90
        })}
      >
        <QuestionWidget
          isReadOnly
          params={{ question: 'How are you?', confirm: 'Yes', decline: 'No', color: '#ffffff' }}
          onChange={() => {}}
          onChangeParams={() => {}}
        />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(StoryObjectType.CLICK_ME, {
          width: 196,
          height: 50,
          realWidth: 196,
          realHeight: 50
        })}
      >
        <ClickMeWidgetControl
          params={{
            text: 'Click me',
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
          width: 196,
          height: 126,
          realWidth: 196,
          realHeight: 126
        })}
      >
        <TalkAboutWidgetControl
          params={{
            text: 'I talk about...',
            image: null,
            color: 'white'
          }}
        />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(StoryObjectType.EMOJI_REACTION, {
          width: '100%',
          height: 70,
          realWidth: 190,
          realHeight: 70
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
          width: 196,
          height: 119,
          realWidth: 196,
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
          width: 196,
          height: 143,
          realWidth: 196,
          realHeight: 143
        })}
      >
        <ChooseAnswerControl
          params={{
            text: 'Choose answer',
            color: 'black',
            markCorrectAnswer: false,
            answers: [
              { id: 'A', title: 'Answer 1' },
              { id: 'B', title: 'Answer 2' }
            ],
            correct: 'A'
          }}
        />
      </WidgetItem>
    </WidgetList>
  );
};
