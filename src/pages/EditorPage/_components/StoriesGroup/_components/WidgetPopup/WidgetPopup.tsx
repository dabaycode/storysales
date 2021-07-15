import React from 'react';
import block from 'bem-cn';
import { useSelector } from 'react-redux';
import './WidgetPopup.scss';
import { ShapeWidgetDropdown, ShapeWidgetParamsType, TalkAboutWidgetSettings } from '@pages';
import { getArrayOfNumbers } from '@utils';
import { RootState, useAppDispatch } from '../../../../../../redux/store';
import editorSlice, {
  StoryObjectType
} from '../../../../../../redux/features/editorFeature/editorSlice';
import { TextWidgetDropdown } from '../../../widgets/TextWidget/_components';
import { SwipeUpWidgetDropdown } from '../../../widgets/SwipeUpWidget/_components';
import { SliderWidgetDropdown } from '../../../widgets/SliderWidget/_components';
import { QuestionWidgetDropdown } from '../../../widgets/QuestionWidget/_components';
import { ClickMeWidgetSettings } from '../../../widgets/ClickMeWidget/_components/ClickMeWidgetSettings';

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

const renderWidget = (type: StoryObjectType, params: any, handleChangeParams: any) => {
  switch (type) {
    case StoryObjectType.RECTANGLE:
      return (
        <ShapeWidgetDropdown
          opacities={opacities}
          params={params}
          withBorderRadius
          onChange={handleChangeParams}
        />
      );
    case StoryObjectType.ELLIPSE:
      return (
        <ShapeWidgetDropdown opacities={opacities} params={params} onChange={handleChangeParams} />
      );
    case StoryObjectType.TEXT:
      return (
        <TextWidgetDropdown
          fontFamilies={fontFamilies}
          fontSizes={fontSizes}
          opacities={opacities}
          params={params}
          onChange={handleChangeParams}
        />
      );
    case StoryObjectType.SWIPE_UP:
      return (
        <SwipeUpWidgetDropdown
          fontFamilies={fontFamilies}
          params={params}
          onChange={handleChangeParams}
        />
      );
    case StoryObjectType.SLIDER:
      return <SliderWidgetDropdown params={params} onChange={handleChangeParams} />;
    case StoryObjectType.QUESTION:
      return <QuestionWidgetDropdown params={params} onChange={handleChangeParams} />;
    case StoryObjectType.CLICK_ME:
      return <ClickMeWidgetSettings params={params} onChange={handleChangeParams} />;
    case StoryObjectType.TALK_ABOUT:
      return <TalkAboutWidgetSettings params={params} onChange={handleChangeParams} />;
    default:
      return (
        <ShapeWidgetDropdown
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
    console.log(params);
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

  return (
    <div
      className={b({ view: state.viewWidgetSettings })}
      style={{
        left: `${selectedObject.position.left * 0.738}px`,
        top: `${(selectedObject.position.top + selectedObject.position.height) * 0.738}px`
      }}
    >
      {renderWidget(selectedObject.content.type, selectedObject.content.style, handleChangeParams)}
    </div>
  );
};

export default WidgetPopup;
