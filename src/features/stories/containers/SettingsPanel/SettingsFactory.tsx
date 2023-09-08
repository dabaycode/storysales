import React, { memo } from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import {
  ChooseAnswerWidgetSettings,
  ClickMeWidgetSettings,
  EllipseWidgetSettings,
  EmojiReactionWidgetSettings,
  GiphyWidgetSettings,
  QuestionWidgetSettings,
  QuizMultipleAnswerWidgetSettings,
  QuizMultipleAnswerWithImageWidgetSettings,
  QuizOneAnswerWidgetSettings,
  QuizRateWidgetSettings,
  ReactangleWidgetSettings,
  SettingsBox,
  SliderWidgetSettings,
  SwipeUpWidgetSettings,
  TalkAboutWidgetSettings,
  TextWidgetSettings,
  TimerWidgetSettings,
  QuizOpenAnswerWidgetSettings,
  useStoryEditorDispatch,
  StoryEditorAction,
  useStoryEditor,
  ImageWidgetSettings,
  VideoWidgetSettings
} from '@modules';
import { RootState } from '@store';
import {
  EditorMode,
  GroupsType,
  STORY_POSITION,
  STORY_POSITION_LARGE,
  SettingAlignOnChangeType,
  StoryLogicTools,
  StorySize,
  getAlignHorizontalPosition,
  getAlignVerticalPosition
} from '@features';
import { WidgetPositionLimitsType, WidgetPositionType, WidgetsTypes } from '@storysdk/react';
import { useParams } from 'react-router-dom';
import { useCurrentStoriesType, useGetCurrentGroup } from '@features/stories/hooks';
import { useCurrentSizePreset, useCurrentWidgetPosititon } from '@hooks';
import { StoryGroupTools } from '../StoryGroupTools';
import { StoryDesignTools } from '../StoryDesignTools';
import SkeletonSettings from './SkeletonSettings';
import './SettingsFactory.scss';

const b = block('SettingsFactory');

const renderWidget = (
  type: WidgetsTypes,
  params: any,
  position: WidgetPositionType,
  id: string,
  positionLimits: WidgetPositionLimitsType,
  keepRatio: boolean,
  handleChangeParams: any,
  handleChangePosition: any,
  handleKeepRationChange: (isKeeping: boolean) => void,
  handleChangeWidgetAlign: (alignParams: SettingAlignOnChangeType) => void
) => {
  switch (type) {
    case WidgetsTypes.RECTANGLE:
      return (
        <ReactangleWidgetSettings
          id={id}
          keepRatio={keepRatio}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangeKeepRatio={handleKeepRationChange}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.ELLIPSE:
      return (
        <EllipseWidgetSettings
          id={id}
          keepRatio={keepRatio}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangeKeepRatio={handleKeepRationChange}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.TEXT:
      return (
        <TextWidgetSettings
          id={id}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.SWIPE_UP:
      return (
        <SwipeUpWidgetSettings
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.SLIDER:
      return (
        <SliderWidgetSettings
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.QUESTION:
      return (
        <QuestionWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.CLICK_ME:
      return (
        <ClickMeWidgetSettings
          id={id}
          keepRatio={keepRatio}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangeKeepRatio={handleKeepRationChange}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.IMAGE:
      return (
        <ImageWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.VIDEO:
      return (
        <VideoWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.TALK_ABOUT:
      return (
        <TalkAboutWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.EMOJI_REACTION:
      return (
        <EmojiReactionWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.TIMER:
      return (
        <TimerWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.CHOOSE_ANSWER:
      return (
        <ChooseAnswerWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.GIPHY:
      return (
        <GiphyWidgetSettings
          id={id}
          keepRatio={keepRatio}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangeKeepRatio={handleKeepRationChange}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.QUIZ_ONE_ANSWER:
      return (
        <QuizOneAnswerWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.QUIZ_MULTIPLE_ANSWERS:
      return (
        <QuizMultipleAnswerWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE:
      return (
        <QuizMultipleAnswerWithImageWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.QUIZ_OPEN_ANSWER:
      return (
        <QuizOpenAnswerWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangePosition={handleChangePosition}
        />
      );
    case WidgetsTypes.QUIZ_RATE:
      return (
        <QuizRateWidgetSettings
          id={id}
          key={id}
          params={params}
          position={position}
          positionLimits={positionLimits}
          onChange={handleChangeParams}
          onChangeAlign={handleChangeWidgetAlign}
          onChangePosition={handleChangePosition}
        />
      );
    default:
      return null;
  }
};

export const SettingsFactory: React.FC = memo(() => {
  const { type, templateId, groupId } = useParams<{
    type: GroupsType;
    templateId?: string;
    groupId?: string;
  }>();

  const currentStoriesType = useCurrentStoriesType(type);
  const editorMode = useSelector((store: RootState) => store[currentStoriesType].editor.editorMode);
  const storyEditorState = useStoryEditor();
  const selectedStory = storyEditorState?.story;
  const selectedWidgetIds = storyEditorState?.selectedWidgetsIds ?? [];
  const storyWidgets = selectedStory?.widgets.filter((item) => item.id === selectedWidgetIds[0]);
  const selectedStoryWidget = storyWidgets?.length ? storyWidgets[0] : null;
  const keepRatio = storyEditorState?.keepRatio;
  const currentGroup = useGetCurrentGroup(type, templateId ?? groupId, !!templateId);
  const currentSizePreset = useCurrentSizePreset(currentGroup);

  const currentPosition = useCurrentWidgetPosititon(
    selectedStoryWidget?.position,
    selectedStoryWidget?.positionByResolutions,
    currentSizePreset?.width,
    currentSizePreset?.height
  );

  const storyEditorDispatch = useStoryEditorDispatch();

  const status = useSelector((store: RootState) => store[currentStoriesType].status);
  if (status === 'pending') {
    return <SkeletonSettings />;
  }

  if (selectedWidgetIds.length > 1) {
    return <StoryGroupTools currentSizePreset={currentSizePreset} />;
  }

  if (!selectedStoryWidget && editorMode === EditorMode.LOGIC) {
    return <StoryLogicTools />;
  }

  if (!selectedStoryWidget) {
    return <StoryDesignTools />;
  }

  const handleChangeParams = (params: any, stopSaveImage?: boolean) => {
    storyEditorDispatch &&
      storyEditorDispatch({
        type: StoryEditorAction.UPDATE_STORY_WIDGET_CONTENT,
        payload: {
          id: selectedStoryWidget.id,
          content: params,
          stopSaveImage
        }
      });
  };

  const handleChangePosition = (params: WidgetPositionType, stopSaveImage?: boolean) => {
    storyEditorDispatch &&
      storyEditorDispatch({
        type: StoryEditorAction.SET_STORY_WIDGET_POSITION,
        payload: {
          id: selectedStoryWidget.id,
          position: params,
          currentSizePreset: currentSizePreset
            ? `${currentSizePreset.width}x${currentSizePreset.height}`
            : undefined,
          stopSaveImage
        }
      });
  };

  const handleKeepRationChange = (isKeeping: boolean) => {
    storyEditorDispatch &&
      storyEditorDispatch({
        type: StoryEditorAction.SET_KEEP_RATIO,
        payload: isKeeping
      });
  };

  const handleChangeWidgetAlign = (alignParams: SettingAlignOnChangeType) => {
    if (alignParams.horizontal) {
      handleChangePosition(
        getAlignHorizontalPosition(
          alignParams.horizontal,
          currentPosition ?? selectedStoryWidget.position,
          currentGroup.settings?.storiesSize === StorySize.LARGE
            ? STORY_POSITION_LARGE
            : STORY_POSITION
        )
      );
    } else if (alignParams.vertical) {
      handleChangePosition(
        getAlignVerticalPosition(
          alignParams.vertical,
          currentPosition ?? selectedStoryWidget.position,
          currentGroup.settings?.storiesSize === StorySize.LARGE
            ? STORY_POSITION_LARGE
            : STORY_POSITION
        )
      );
    }
  };

  return (
    <div className={b()}>
      <SettingsBox>
        {renderWidget(
          selectedStoryWidget.content.type,
          selectedStoryWidget.content.params,
          currentPosition ?? selectedStoryWidget.position,
          selectedStoryWidget.id,
          selectedStoryWidget.positionLimits,
          keepRatio ?? false,
          handleChangeParams,
          handleChangePosition,
          handleKeepRationChange,
          handleChangeWidgetAlign
        )}
      </SettingsBox>
    </div>
  );
});
