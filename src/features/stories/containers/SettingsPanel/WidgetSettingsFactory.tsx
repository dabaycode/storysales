import React, { memo } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import {
  ChooseAnswerSettings,
  SettingsBox,
  TalkAboutWidgetSettings,
  TimerWidgetSettings
} from '@modules';
import { RootState, useAppDispatch } from '@store';
import {
  storiesSlice,
  StoryObjectType,
  WidgetPositionType,
  WidgetPositionLimitsType
} from '@features';
import { SwipeUpWidgetSettings } from '@modules/EditorModule/widgets/SwipeUpWidget/_components';
import { ReactangleWidgetSettings } from '@modules/EditorModule/widgets/RectangleWidget/_components';
import { EllipseWidgetSettings } from '@modules/EditorModule/widgets/EllipseWidget/_components';
import { SliderWidgetSettings } from '@modules/EditorModule/widgets/SliderWidget/_components';
import { QuestionWidgetSettings } from '@modules/EditorModule/widgets/QuestionWidget/_components';
import { ClickMeWidgetSettings } from '@modules/EditorModule/widgets/ClickMeWidget/_components/ClickMeWidgetSettings';
import { EmojiReactionWidgetSettings } from '@modules/EditorModule/widgets/EmojiReactionWidget';
import { TextWidgetSettings } from '@modules/EditorModule/widgets/TextWidget/_components';
import { GiphyWidgetSettings } from '@modules/EditorModule/widgets/GiphyWidget/_components/GiphyWidgetSettings';
import { StoryGroupTools } from '../StoryGroupTools';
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
  id: string,
  positionLimits: WidgetPositionLimitsType
) => {
  switch (type) {
    case StoryObjectType.RECTANGLE:
      return (
        <ReactangleWidgetSettings
          id={id}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.ELLIPSE:
      return (
        <EllipseWidgetSettings
          id={id}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.TEXT:
      return (
        <TextWidgetSettings
          id={id}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.SWIPE_UP:
      return (
        <SwipeUpWidgetSettings
          id={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.SLIDER:
      return (
        <SliderWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.QUESTION:
      return (
        <QuestionWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.CLICK_ME:
      return (
        <ClickMeWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.TALK_ABOUT:
      return (
        <TalkAboutWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.EMOJI_REACTION:
      return (
        <EmojiReactionWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.TIMER:
      return (
        <TimerWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.CHOOSE_ANSWER:
      return (
        <ChooseAnswerSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.GIPHY:
      return (
        <GiphyWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    default:
      return null;
  }
};

const WidgetSettingsFactory: React.FC = memo(() => {
  const dispatch = useAppDispatch();
  const selectedWidgetIds = useSelector(
    (store: RootState) => store.stories.editor.selectedWidgetIds
  );
  const selectedStoryId =
    useSelector((store: RootState) => store.stories.editor.selectedStoryId) ?? '';
  const selectedStory = useSelector((store: RootState) => store.stories.stories[selectedStoryId]);
  const storyWidgets = selectedStory?.widgets.filter((item) => item.id === selectedWidgetIds[0]);
  const selectedStoryWidget = storyWidgets?.length ? storyWidgets[0] : null;

  const status = useSelector((store: RootState) => store.stories.status);

  if (status === 'pending') {
    return <SkeletonSettings />;
  }

  if (selectedWidgetIds.length > 1) {
    return <StoryGroupTools />;
  }

  if (!selectedStoryWidget) {
    return <StoryTools />;
  }

  const handleChangeParams = (params: any) => {
    dispatch(
      storiesSlice.actions.updateStoryWidget({
        widgetId: selectedStoryWidget.id,
        widget: {
          ...selectedStoryWidget,
          content: {
            ...selectedStoryWidget.content,
            params
          }
        }
      })
    );
  };

  const handleChangePosition = (params: WidgetPositionType) => {
    dispatch(
      storiesSlice.actions.updateStoryWidget({
        widgetId: selectedStoryWidget.id,
        widget: {
          ...selectedStoryWidget,
          position: params
        }
      })
    );
  };

  return (
    <div className={b()}>
      <SettingsBox>
        {renderWidget(
          selectedStoryWidget.content.type,
          selectedStoryWidget.content.params,
          selectedStoryWidget.position,
          handleChangeParams,
          handleChangePosition,
          selectedStoryWidget.id,
          selectedStoryWidget.positionLimits
        )}
      </SettingsBox>
    </div>
  );
});

export default WidgetSettingsFactory;
