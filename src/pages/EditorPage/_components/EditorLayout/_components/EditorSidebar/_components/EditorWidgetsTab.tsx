import React from 'react';
import {
  QuestionWidget,
  ReadOnlyWidgetControl,
  SliderWidget,
  SwipeUpIcon,
  ClickMeWidgetControl
} from '@pages';
import { useAppDispatch } from '../../../../../../../redux/store';
import editorSlice, {
  StoryObjectType
} from '../../../../../../../redux/features/editorFeature/editorSlice';
import createStoryObject from '../../../../../../../redux/features/editorFeature/utils/createStoryObject';
import { ShareLineIcon } from '../../../../widgets/_components/MaterialIconsPicker/_components/MaterialIcons/icons';
import { WidgetItem, WidgetList } from './WidgetList/WidgetList';

export const EditorWidgetsTab = () => {
  const dispatch = useAppDispatch();

  const createObject = (type: StoryObjectType) => () => {
    dispatch(editorSlice.actions.pushObject(createStoryObject(type)));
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
            text: 'Click Me',
            fontFamily: '',
            fontSize: '16px',
            color: '',
            borderRadius: 50,
            backgroundColor: '',
            borderWidth: 2,
            borderColor: '',
            hasBorder: true,
            url: 'https://example.com',
            icon: {
              name: 'share',
              MaterialIcon: ShareLineIcon
            }
          }}
        />
      </WidgetItem>
    </WidgetList>
  );
};
