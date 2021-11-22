import React from 'react';
import block from 'bem-cn';
import { OverlayScrollbarsComponent } from 'overlayscrollbars-react';
import 'overlayscrollbars/css/OverlayScrollbars.css';
import { useSelector } from 'react-redux';
import {
  ChooseAnswerSettings,
  SettingsBox,
  ShapeWidgetParamsType,
  TalkAboutWidgetSettings,
  TimerWidgetSettings
} from '@modules';
import { RootState, useAppDispatch } from '@store';
import { storiesSlice, StoryObjectType, WidgetPositionType } from '@features';
import { SwipeUpWidgetSettings } from '@modules/EditorModule/widgets/SwipeUpWidget/_components';
import { ReactangleWidgetSettings } from '@modules/EditorModule/widgets/RectangleWidget/_components';
import { EllipseWidgetSettings } from '@modules/EditorModule/widgets/EllipseWidget/_components';
import { SliderWidgetSettings } from '@modules/EditorModule/widgets/SliderWidget/_components';
import { QuestionWidgetSettings } from '@modules/EditorModule/widgets/QuestionWidget/_components';
import { ClickMeWidgetSettings } from '@modules/EditorModule/widgets/ClickMeWidget/_components/ClickMeWidgetSettings';
import { EmojiReactionWidgetSettings } from '@modules/EditorModule/widgets/EmojiReactionWidget';
import { TextWidgetSettings } from '@modules/EditorModule/widgets/TextWidget/_components';
import { GiphyWidgetSettings } from '@modules/EditorModule/widgets/GiphyWidget/_components/GiphyWidgetSettings';
import StoryTools from '../StoryTools/StoryTools';
import SkeletonSettings from './SkeletonSettings';

import './WidgetSettingsFactory.scss';

const b = block('WidgetSettingsFactory');

const renderWidget = (
  type: StoryObjectType,
  params: any,
  position: WidgetPositionType,
  handleChangeParams: any,
  handleChangePosition: any,
  key: string
) => {
  switch (type) {
    case StoryObjectType.RECTANGLE:
      return (
        <ReactangleWidgetSettings
          key={key}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.ELLIPSE:
      return (
        <EllipseWidgetSettings
          key={key}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.TEXT:
      return (
        <TextWidgetSettings
          key={key}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.SWIPE_UP:
      return (
        <SwipeUpWidgetSettings
          key={key}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.SLIDER:
      return (
        <SliderWidgetSettings
          key={key}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.QUESTION:
      return (
        <QuestionWidgetSettings
          key={key}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.CLICK_ME:
      return (
        <ClickMeWidgetSettings
          key={key}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.TALK_ABOUT:
      return (
        <TalkAboutWidgetSettings
          key={key}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.EMOJI_REACTION:
      return (
        <EmojiReactionWidgetSettings
          key={key}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.TIMER:
      return (
        <TimerWidgetSettings
          key={key}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.CHOOSE_ANSWER:
      return (
        <ChooseAnswerSettings
          key={key}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.GIPHY:
      return (
        <GiphyWidgetSettings
          key={key}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    default:
      return null;
  }
};

const WidgetSettingsFactory: React.FunctionComponent = () => {
  const dispatch = useAppDispatch();
  const state = useSelector((store: RootState) => store.stories);

  const story = state.stories[state.editor.selectedStory];
  if (!story || state.status === 'pending') {
    return <SkeletonSettings />;
  }

  const selectedObject = story.widgets.find(({ id }) => id === state.editor.selectedWidget);
  if (!selectedObject) {
    return <StoryTools />;
  }

  const handleChangeParams = (params: ShapeWidgetParamsType) => {
    dispatch(
      storiesSlice.actions.updateStoryWidget({
        widgetId: selectedObject.id,
        widget: {
          ...selectedObject,
          content: {
            ...selectedObject.content,
            params
          }
        }
      })
    );
  };

  const handleChangePosition = (params: WidgetPositionType) => {
    dispatch(
      storiesSlice.actions.updateStoryWidget({
        widgetId: selectedObject.id,
        widget: {
          ...selectedObject,
          position: params
        }
      })
    );
  };

  return (
    <div className={b()}>
      <SettingsBox>
        {renderWidget(
          selectedObject.content.type,
          selectedObject.content.params,
          selectedObject.position,
          handleChangeParams,
          handleChangePosition,
          selectedObject.id
        )}
      </SettingsBox>
    </div>
  );
};

export default WidgetSettingsFactory;
