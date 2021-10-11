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
import { storiesSlice, StoryObjectType } from '@features';
import StoryWidgetFactory from '../../../../../../../features/stories/utils/StoryWidgetFactory';
import { ShareLineIcon } from '../../../../../widgets/_components/MaterialIconsPicker/_components/MaterialIcons/icons';
import { EmojiReactionWidgetControl } from '../../../../../widgets/EmojiReactionWidget';
import { WidgetItem, WidgetList } from './WidgetList/WidgetList';

const storyWidgetFactory = new StoryWidgetFactory();

export const EditorWidgetsTab = () => {
  const dispatch = useAppDispatch();

  const createObject = (type: StoryObjectType) => (e: React.MouseEvent<HTMLButtonElement>) => {
    dispatch(storiesSlice.actions.addStoryWidget(storyWidgetFactory.make(type)));
    e.currentTarget.blur();
  };

  return (
    <WidgetList>
      <WidgetItem onClick={createObject(StoryObjectType.SWIPE_UP)}>
        <ReadOnlyWidgetControl icon={SwipeUpIcon} isVertical text="Swipe up" />
      </WidgetItem>
      <WidgetItem onClick={createObject(StoryObjectType.SLIDER)}>
        <SliderWidget
          params={{ color: 'white', emoji: 'smile', value: 50 }}
          onChange={() => {}}
          onChangeParams={() => {}}
        />
      </WidgetItem>
      <WidgetItem onClick={createObject(StoryObjectType.QUESTION)}>
        <QuestionWidget
          isReadOnly
          params={{ question: 'How are you?', confirm: 'Yes', decline: 'No', color: '#ffffff' }}
          onChange={() => {}}
          onChangeParams={() => {}}
        />
      </WidgetItem>
      <WidgetItem onClick={createObject(StoryObjectType.CLICK_ME)}>
        <ClickMeWidgetControl
          params={{
            text: 'Click me',
            fontFamily: 'Roboto',
            fontSize: '16px',
            color: '#ffffff',
            borderRadius: 50,
            backgroundColor: { type: 'color', value: '#9D09E3' },
            borderWidth: 2,
            borderColor: '',
            hasBorder: false,
            url: '',
            icon: {
              name: 'share',
              MaterialIcon: ShareLineIcon
            }
          }}
        />
      </WidgetItem>
      <WidgetItem onClick={createObject(StoryObjectType.TALK_ABOUT)}>
        <TalkAboutWidgetControl
          params={{
            text: 'I talk about...',
            image: null,
            color: 'white'
          }}
        />
      </WidgetItem>
      <WidgetItem onClick={createObject(StoryObjectType.EMOJI_REACTION)}>
        <EmojiReactionWidgetControl
          params={{
            color: 'white',
            emoji: ['smile', 'thumbsup', 'fire']
          }}
        />
      </WidgetItem>
      <WidgetItem onClick={createObject(StoryObjectType.TIMER)}>
        <TimerWidgetControl
          params={{
            time: new Date(new Date().getTime() + 1000 * 3600 * 12 * 3).getTime(),
            text: 'Timer',
            color: 'white'
          }}
        />
      </WidgetItem>
      <WidgetItem onClick={createObject(StoryObjectType.CHOOSE_ANSWER)}>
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
