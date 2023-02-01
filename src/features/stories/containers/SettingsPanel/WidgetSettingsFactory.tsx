import React, { memo } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import {
  ChooseAnswerSettings,
  QuizMultipleAnswerWidgetSettings,
  QuizMultipleAnswerWithImageWidgetSettings,
  QuizOneAnswerWidgetSettings,
  QuizRateWidgetSettings,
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
import { WidgetsToImage } from '@features/stories/consts';
import { QuizOpenAnswerWidgetSettings } from '@modules/EditorModule/widgets/QuizOpenAnswerWidget';
import { StoryGroupTools } from '../StoryGroupTools';
import StoryTools from '../StoryTools/StoryTools';
import SkeletonSettings from './SkeletonSettings';
import './WidgetSettingsFactory.scss';

const b = block('WidgetSettingsFactory');

const renderWidget = (
  type: StoryObjectType,
  params: any,
  position: WidgetPositionType,
  id: string,
  positionLimits: WidgetPositionLimitsType,
  keepRatio: boolean,
  handleChangeParams: any,
  handleChangePosition: any,
  handleKeepRationChange: (isKeeping: boolean) => void
) => {
  switch (type) {
    case StoryObjectType.RECTANGLE:
      return (
        <ReactangleWidgetSettings
          id={id}
          keepRatio={keepRatio}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangeKeepRatio={handleKeepRationChange}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.ELLIPSE:
      return (
        <EllipseWidgetSettings
          id={id}
          keepRatio={keepRatio}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangeKeepRatio={handleKeepRationChange}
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
          keepRatio={keepRatio}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeKeepRatio={handleKeepRationChange}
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
          keepRatio={keepRatio}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeKeepRatio={handleKeepRationChange}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.QUIZ_ONE_ANSWER:
      return (
        <QuizOneAnswerWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.QUIZ_MULTIPLE_ANSWERS:
      return (
        <QuizMultipleAnswerWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE:
      return (
        <QuizMultipleAnswerWithImageWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.QUIZ_OPEN_ANSWER:
      return (
        <QuizOpenAnswerWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangePosition={handleChangePosition}
        />
      );
    case StoryObjectType.QUIZ_RATE:
      return (
        <QuizRateWidgetSettings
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
  const keepRatio = useSelector((store: RootState) => store.stories.editor.keepRatio);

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

  const handleChangeParams = (params: any, stopSaveImage?: boolean) => {
    dispatch(
      storiesSlice.actions.updateStoryWidget({
        widgetId: selectedStoryWidget.id,
        widget: {
          ...selectedStoryWidget,
          content: {
            ...selectedStoryWidget.content,
            params
          }
        },
        needToSaveImage: !stopSaveImage && WidgetsToImage.includes(selectedStoryWidget.content.type)
      })
    );
  };

  const handleChangePosition = (params: WidgetPositionType, stopSaveImage?: boolean) => {
    dispatch(
      storiesSlice.actions.updateStoryWidget({
        widgetId: selectedStoryWidget.id,
        widget: {
          ...selectedStoryWidget,
          position: params
        },
        needToSaveImage: !stopSaveImage && WidgetsToImage.includes(selectedStoryWidget.content.type)
      })
    );
  };

  const handleKeepRationChange = (isKeeping: boolean) => {
    dispatch(storiesSlice.actions.setKeepRatio(isKeeping));
  };

  return (
    <div className={b()}>
      <SettingsBox>
        {renderWidget(
          selectedStoryWidget.content.type,
          selectedStoryWidget.content.params,
          selectedStoryWidget.position,
          selectedStoryWidget.id,
          selectedStoryWidget.positionLimits,
          keepRatio,
          handleChangeParams,
          handleChangePosition,
          handleKeepRationChange
        )}
      </SettingsBox>
    </div>
  );
});

export default WidgetSettingsFactory;
