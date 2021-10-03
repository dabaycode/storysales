import React from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import {
  ChooseAnswerSettings,
  ShapeWidgetDropdown,
  ShapeWidgetParamsType,
  TalkAboutWidgetSettings,
  TimerWidgetSettings
} from '@modules';
import { RootState, useAppDispatch } from '@store';
import { storiesSlice, StoryObjectType } from '@features';
import { TextWidgetDropdown } from '@modules/EditorModule/widgets/TextWidget/_components';
import { SwipeUpWidgetDropdown } from '@modules/EditorModule/widgets/SwipeUpWidget/_components';
import { SliderWidgetDropdown } from '@modules/EditorModule/widgets/SliderWidget/_components';
import { QuestionWidgetDropdown } from '@modules/EditorModule/widgets/QuestionWidget/_components';
import { ClickMeWidgetSettings } from '@modules/EditorModule/widgets/ClickMeWidget/_components/ClickMeWidgetSettings';
import { EmojiReactionWidgetSettings } from '@modules/EditorModule/widgets/EmojiReactionWidget';
import { getArrayOfNumbers } from '@utils';
import './WidgetSettingsFactory.scss';

const b = block('WidgetSettingsFactory');

const fontFamilies = ['Roboto', 'Arial', 'Calibry', 'Imact', 'Lobster'].map((i) => ({
  id: i,
  label: i
}));
const opacities: Array<string> = getArrayOfNumbers({
  length: 101,
  isStrings: true,
  postfix: '%'
});
const fontSizes = [8, 10, 12, 14, 16, 18, 24, 30, 36, 48, 60, 72].map((i) => ({ id: i, label: i }));

const renderWidget = (type: StoryObjectType, params: any, handleChangeParams: any, key: string) => {
  switch (type) {
    case StoryObjectType.RECTANGLE:
      return (
        <ShapeWidgetDropdown
          key={key}
          opacities={opacities}
          params={params}
          withBorderRadius
          onChange={handleChangeParams}
        />
      );
    case StoryObjectType.ELLIPSE:
      return (
        <ShapeWidgetDropdown
          key={key}
          opacities={opacities}
          params={params}
          onChange={handleChangeParams}
        />
      );
    case StoryObjectType.TEXT:
      return (
        <TextWidgetDropdown
          fontFamilies={fontFamilies}
          fontSizes={fontSizes}
          key={key}
          opacities={opacities}
          params={params}
          onChange={handleChangeParams}
        />
      );
    case StoryObjectType.SWIPE_UP:
      return (
        <SwipeUpWidgetDropdown
          fontFamilies={fontFamilies}
          key={key}
          params={params}
          onChange={handleChangeParams}
        />
      );
    case StoryObjectType.SLIDER:
      return <SliderWidgetDropdown key={key} params={params} onChange={handleChangeParams} />;
    case StoryObjectType.QUESTION:
      return <QuestionWidgetDropdown key={key} params={params} onChange={handleChangeParams} />;
    case StoryObjectType.CLICK_ME:
      return <ClickMeWidgetSettings key={key} params={params} onChange={handleChangeParams} />;
    case StoryObjectType.TALK_ABOUT:
      return <TalkAboutWidgetSettings key={key} params={params} onChange={handleChangeParams} />;
    case StoryObjectType.EMOJI_REACTION:
      return (
        <EmojiReactionWidgetSettings key={key} params={params} onChange={handleChangeParams} />
      );
    case StoryObjectType.TIMER:
      return <TimerWidgetSettings key={key} params={params} onChange={handleChangeParams} />;
    case StoryObjectType.CHOOSE_ANSWER:
      return <ChooseAnswerSettings key={key} params={params} onChange={handleChangeParams} />;
    case StoryObjectType.GIPHY:
      return null;
    default:
      return (
        <ShapeWidgetDropdown
          key={key}
          opacities={opacities}
          params={params}
          withBorderRadius
          onChange={handleChangeParams}
        />
      );
  }
};

const WidgetSettingsFactory: React.FunctionComponent = (props) => {
  const dispatch = useAppDispatch();
  const story = useSelector(
    (store: RootState) => store.stories.stories[store.stories.editor.selectedStory]
  );
  const { selectedWidget, viewSettings } = useSelector((store: RootState) => store.stories.editor);
  const selectedObject = story.widgets.find(({ id }) => id === selectedWidget);

  if (!selectedObject) {
    return null;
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

  const style = {
    left: `${selectedObject.position.x * (window.innerHeight < 800 ? 0.738 : 1)}px`,
    top: `${
      (selectedObject.position.y + selectedObject.position.height) *
      (window.innerHeight < 800 ? 0.738 : 1)
    }px`
  };

  return (
    <div className={b({ view: viewSettings })} style={style}>
      {renderWidget(
        selectedObject.content.type,
        selectedObject.content.params,
        handleChangeParams,
        selectedObject.id
      )}
    </div>
  );
};

export default WidgetSettingsFactory;
