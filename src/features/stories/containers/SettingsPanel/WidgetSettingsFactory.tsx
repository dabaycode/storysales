import React from 'react';
import block from 'bem-cn';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import { useSelector } from 'react-redux';
import {
  ChooseAnswerSettings,
  SettingsBox,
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
import StoryTools from '../StoryTools/StoryTools';
import './WidgetSettingsFactory.scss';
import { SettingsInput } from '../../editorSettings/components/SettingsInput/SettingsInput';
import { ControlGroup } from '../../editorSettings/components/ControlGroup/ControlGroup';
import { ShapeSettings } from '../../editorSettings/settings/ShapeSettings';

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
      return <ShapeSettings key={key} params={params} onChange={handleChangeParams} />;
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

const WidgetSettingsFactory: React.FunctionComponent = () => {
  const dispatch = useAppDispatch();
  const state = useSelector((store: RootState) => store.stories);

  const story = state.stories[state.editor.selectedStory];

  if (!story || state.status === 'pending') {
    return (
      <SkeletonTheme color="#05051d" highlightColor="#0e0e2a">
        <SettingsBox>
          <SettingsBox.Group title={<Skeleton height={15} />}>
            <SettingsBox.Field>
              <Skeleton height={40} />
            </SettingsBox.Field>
          </SettingsBox.Group>
          <SettingsBox.Group title={<Skeleton height={15} />}>
            <SettingsBox.Field>
              <Skeleton height={40} />
            </SettingsBox.Field>
          </SettingsBox.Group>
          <SettingsBox.Group title={<Skeleton height={15} />}>
            <SettingsBox.Field>
              <Skeleton height={40} />
            </SettingsBox.Field>
          </SettingsBox.Group>
          <SettingsBox.Group title={<Skeleton height={15} />}>
            <SettingsBox.Field>
              <Skeleton height={40} />
            </SettingsBox.Field>
            <SettingsBox.Field>
              <Skeleton height={40} />
            </SettingsBox.Field>
          </SettingsBox.Group>
        </SettingsBox>
      </SkeletonTheme>
    );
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

  const handleChangePosition = (field: string) => (value: string | number) => {
    dispatch(
      storiesSlice.actions.updateStoryWidget({
        widgetId: selectedObject.id,
        widget: {
          ...selectedObject,
          position: {
            ...selectedObject.position,
            [field]: value
          }
        }
      })
    );
  };

  return (
    <div className={b()}>
      <SettingsBox>
        <SettingsBox.Group title="Position">
          <SettingsBox.Field>
            <ControlGroup>
              <SettingsInput
                postfix="px"
                prefix="X"
                type="number"
                value={Math.round(selectedObject.position.x)}
                onChange={handleChangePosition('x')}
              />
              <SettingsInput
                postfix="px"
                prefix="Y"
                type="number"
                value={Math.round(selectedObject.position.y)}
                onChange={handleChangePosition('y')}
              />
            </ControlGroup>
          </SettingsBox.Field>
          <SettingsBox.Field>
            <ControlGroup>
              <SettingsInput
                postfix="px"
                prefix="W"
                type="number"
                value={selectedObject.position.width}
                onChange={handleChangePosition('width')}
              />
              <SettingsInput
                postfix="px"
                prefix="H"
                type="number"
                value={selectedObject.position.height}
                onChange={handleChangePosition('height')}
              />
            </ControlGroup>
          </SettingsBox.Field>
        </SettingsBox.Group>
      </SettingsBox>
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
