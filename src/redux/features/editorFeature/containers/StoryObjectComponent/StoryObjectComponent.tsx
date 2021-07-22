import React from 'react';
import cn from 'classnames';
import Moveable from 'react-moveable';
import './StoryObjectComponent.scss';
import {
  EllipseWidget,
  QuestionWidget,
  RectangleWidget,
  ClickMeWidgetControl,
  TalkAboutWidgetControl,
  TimerWidgetControl,
  GiphyWidgetControl,
  ChooseAnswerControl
} from '@pages';
import { getArrayOfNumbers } from '@utils';
import editorSlice, { StoryObject, StoryObjectType } from '../../editorSlice';
import { useAppDispatch } from '../../../../store';
import { TextWidgetControl } from '../../../../../pages/EditorPage/_components/widgets/TextWidget/_components';
import { SwipeUpWidgetControl } from '../../../../../pages/EditorPage/_components/widgets/SwipeUpWidget/_components';
import { SliderWidgetControl } from '../../../../../pages/EditorPage/_components/widgets/SliderWidget/_components';
import { QuestionWidgetControl } from '../../../../../pages/EditorPage/_components/widgets/QuestionWidget/_components';
import { EmojiReactionWidgetControl } from '../../../../../pages/EditorPage/_components/widgets/EmojiReactionWidget';

interface Props extends StoryObject {
  isSelected: boolean;
}

const opacities: Array<string> = getArrayOfNumbers({
  length: 101,
  isStrings: true,
  postfix: '%'
});

const StoryObjectComponent = (props: Props) => {
  const dispatch = useAppDispatch();

  const [frame] = React.useState({
    rotate: 0,
    translate: [0, 0]
  });

  const targetRef = React.useRef(null);

  const { position, id, isSelected } = props;

  const handleSelectObject = (e: any) => {
    e.stopPropagation();
    dispatch(editorSlice.actions.selectObject(id));
  };

  const handleChangeText = (text: string) => {
    dispatch(
      editorSlice.actions.updateObject({
        id,
        content: {
          ...props.content,
          style: {
            ...props.content.style,
            text
          }
        }
      })
    );
  };

  const renderWidget = () => {
    switch (props.content.type) {
      case StoryObjectType.RECTANGLE:
        return <RectangleWidget opacities={opacities} params={props.content.style} />;
      case StoryObjectType.ELLIPSE:
        return <EllipseWidget opacities={opacities} params={props.content.style} />;
      case StoryObjectType.TEXT:
        return <TextWidgetControl params={props.content.style} onChange={handleChangeText} />;
      case StoryObjectType.SWIPE_UP:
        return <SwipeUpWidgetControl params={props.content.style} />;
      case StoryObjectType.SLIDER:
        return <SliderWidgetControl params={props.content.style} onChange={() => {}} />;
      case StoryObjectType.QUESTION:
        return <QuestionWidgetControl params={props.content.style} />;
      case StoryObjectType.CLICK_ME:
        return <ClickMeWidgetControl params={props.content.style} />;
      case StoryObjectType.TALK_ABOUT:
        return <TalkAboutWidgetControl params={props.content.style} />;
      case StoryObjectType.EMOJI_REACTION:
        return <EmojiReactionWidgetControl params={props.content.style} />;
      case StoryObjectType.TIMER:
        return <TimerWidgetControl params={props.content.style} />;
      case StoryObjectType.CHOOSE_ANSWER:
        return <ChooseAnswerControl params={props.content.style} />;
      case StoryObjectType.GIPHY:
        return <GiphyWidgetControl params={props.content.style} width={props.position.width} />;
      default:
        return <RectangleWidget isEditor />;
    }
  };

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions,jsx-a11y/click-events-have-key-events */}
      <div
        className={cn('storyObjectComponent', { storyObjectComponent_isSelected: isSelected })}
        ref={targetRef}
        style={{
          width: `${position.width}px`,
          height: `${position.height}px`
        }}
        onClick={handleSelectObject}
      >
        <div className="storyObjectComponent__handle">{renderWidget()}</div>
      </div>
      {isSelected && (
        <Moveable
          draggable
          origin={false}
          padding={{ left: 6, top: 6, right: 6, bottom: 6 }}
          renderDirections={['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se']}
          resizable
          rotatable
          rotationPosition="top"
          target={targetRef}
          zoom={1.354}
          onDrag={(e) => {
            frame.translate = e.beforeTranslate;
            dispatch(
              editorSlice.actions.updateObject({
                id,
                position: {
                  ...position,
                  width: e.width,
                  height: e.height,
                  left: e.beforeTranslate[0],
                  top: e.beforeTranslate[1]
                }
              })
            );
          }}
          onDragEnd={() => {
            dispatch(editorSlice.actions.setViewWidgetSettings(true));
          }}
          onDragOrigin={(e) => {
            frame.translate = e.drag.beforeTranslate;
          }}
          onDragOriginStart={(e) => {
            e.dragStart && e.dragStart.set(frame.translate);
          }}
          onDragStart={(e) => {
            e.set(frame.translate);
            dispatch(editorSlice.actions.setViewWidgetSettings(false));
          }}
          onRender={(e) => {
            const { translate, rotate } = frame;
            e.target.style.transform = `translate(${translate[0]}px, ${translate[1]}px) rotate(${rotate}deg)`;
          }}
          onResize={(e) => {
            const beforeTranslate = e.drag.beforeTranslate;

            frame.translate = beforeTranslate;
            e.target.style.width = `${e.width}px`;
            e.target.style.height = `${e.height}px`;
            e.target.style.transform = `translate(${beforeTranslate[0]}px, ${beforeTranslate[1]}px)`;
            dispatch(
              editorSlice.actions.updateObject({
                id,
                position: {
                  ...position,
                  width: e.width,
                  height: e.height,
                  left: beforeTranslate[0],
                  top: beforeTranslate[1]
                }
              })
            );
          }}
          onResizeStart={(e) => {
            e.setOrigin(['%', '%']);
            e.dragStart && e.dragStart.set(frame.translate);
          }}
          onRotate={(e) => {
            frame.rotate = e.beforeRotate;
            e.target.style.transform = `rotate(${e.beforeRotate}deg)`;
          }}
          onRotateStart={(e) => {
            e.set(frame.rotate);
          }}
        />
      )}
    </>
  );
};

export default StoryObjectComponent;
