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
import StoryWidgetFactory from '../../../../../../../features/stories/utils/StoryWidgetFactory';
import { ShareLineIcon } from '../../../../../widgets/_components/MaterialIconsPicker/_components/MaterialIcons/icons';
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
          height: 50
        })}
      >
        <ReadOnlyWidgetControl icon={SwipeUpIcon} isVertical text="Swipe up" />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(StoryObjectType.SLIDER, {
          width: 200,
          height: 100
        })}
      >
        <SliderWidget
          params={{ color: 'white', emoji: 'smile', value: 50 }}
          onChange={() => {}}
          onChangeParams={() => {}}
        />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(StoryObjectType.QUESTION, {
          width: 200,
          height: 90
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
          width: 200,
          height: 50
        })}
      >
        <ClickMeWidgetControl
          params={{
            text: 'Click me',
            fontFamily: 'Roboto',
            fontSize: 16,
            color: '#ffffff',
            fontStyle: 'medium-normal',
            opacity: 100,
            borderOpacity: 100,
            borderRadius: 50,
            backgroundColor: { type: 'color', value: '#9D09E3' },
            borderWidth: 2,
            borderColor: '#ffffff',
            hasBorder: false,
            hasIcon: true,
            url: '',
            icon: {
              name: 'share',
              MaterialIcon: ShareLineIcon
            }
          }}
        />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(StoryObjectType.TALK_ABOUT, {
          width: 200,
          height: 130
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
          width: 200,
          height: 70
        })}
      >
        <EmojiReactionWidgetControl
          params={{
            color: 'white',
            emoji: ['smile', 'thumbsup', 'fire']
          }}
        />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(StoryObjectType.TIMER, {
          width: 200,
          height: 110
        })}
      >
        <TimerWidgetControl
          params={{
            time: new Date(new Date().getTime() + 1000 * 3600 * 12 * 3).getTime(),
            text: 'Timer',
            color: 'white'
          }}
        />
      </WidgetItem>
      <WidgetItem
        onClick={createObject(StoryObjectType.CHOOSE_ANSWER, {
          width: 200,
          height: 150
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
