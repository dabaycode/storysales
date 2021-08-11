import React from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import './WidgetPopup.scss';
import {
  ChooseAnswerSettings,
  ShapeWidgetDropdown,
  ShapeWidgetParamsType,
  TalkAboutWidgetSettings,
  TimerWidgetSettings
} from '@pages';
import { getArrayOfNumbers } from '@utils';
import { RootState, useAppDispatch } from '../../../../../../store';
import editorSlice, { StoryObjectType } from '../../../../editorSlice';
import { TextWidgetDropdown } from '../../../../../../pages/EditorPage/_components/widgets/TextWidget/_components';
import { SwipeUpWidgetDropdown } from '../../../../../../pages/EditorPage/_components/widgets/SwipeUpWidget/_components';
import { SliderWidgetDropdown } from '../../../../../../pages/EditorPage/_components/widgets/SliderWidget/_components';
import { QuestionWidgetDropdown } from '../../../../../../pages/EditorPage/_components/widgets/QuestionWidget/_components';
import { ClickMeWidgetSettings } from '../../../../../../pages/EditorPage/_components/widgets/ClickMeWidget/_components/ClickMeWidgetSettings';
import { EmojiReactionWidgetSettings } from '../../../../../../pages/EditorPage/_components/widgets/EmojiReactionWidget';

const b = block('WidgetPopup');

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

const renderWidget = (type: StoryObjectType, params: any, handleChangeParams: any, key: number) => {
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

const WidgetPopup: React.FunctionComponent = (props) => {
  const dispatch = useAppDispatch();
  const state = useSelector((store: RootState) => store.editor);

  const selectedObject = state.objects.find(({ id }) => id === state.selectedObject);

  if (!selectedObject) {
    return null;
  }

  const handleChangeParams = (params: ShapeWidgetParamsType) => {
    dispatch(
      editorSlice.actions.updateObject({
        ...selectedObject,
        content: {
          ...selectedObject.content,
          style: params
        }
      })
    );
  };

  const style = {
    left: `${selectedObject.position.left * (window.innerHeight < 800 ? 0.738 : 1)}px`,
    top: `${
      (selectedObject.position.top + selectedObject.position.height) *
      (window.innerHeight < 800 ? 0.738 : 1)
    }px`
  };

  return (
    <div className={b({ view: state.viewWidgetSettings })} style={style}>
      {renderWidget(
        selectedObject.content.type,
        selectedObject.content.style,
        handleChangeParams,
        selectedObject.id
      )}
    </div>
  );
};

export default WidgetPopup;
