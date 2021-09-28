import React from 'react';
import cn from 'classnames';
import Moveable from 'react-moveable';
import './StoryObjectComponent.scss';
import { useAppDispatch } from '@store';
import {
  EllipseWidget,
  RectangleWidget,
  ClickMeWidgetControl,
  TalkAboutWidgetControl,
  TimerWidgetControl,
  GiphyWidgetControl,
  ChooseAnswerControl
} from '@modules';
import { getArrayOfNumbers } from '@utils';
import editorSlice, { StoryObject, StoryObjectType } from '../../editorSlice';
import { TextWidgetControl } from '../../../../modules/EditorModule/widgets/TextWidget/_components';
import { SwipeUpWidgetControl } from '../../../../modules/EditorModule/widgets/SwipeUpWidget/_components';
import { SliderWidgetControl } from '../../../../modules/EditorModule/widgets/SliderWidget/_components';
import { QuestionWidgetControl } from '../../../../modules/EditorModule/widgets/QuestionWidget/_components';
import { EmojiReactionWidgetControl } from '../../../../modules/EditorModule/widgets/EmojiReactionWidget';

interface Props extends StoryObject {
  isSelected: boolean;
}

const opacities: Array<string> = getArrayOfNumbers({
  length: 101,
  isStrings: true,
  postfix: '%'
});

const PADDING = { left: 6, top: 6, right: 6, bottom: 6 };
const RENDER_DIRECTIONS = ['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se'];

const StoryObjectComponent = (props: Props) => {
  const dispatch = useAppDispatch();

  const targetRef = React.useRef(null);

  const { position, id, isSelected } = props;

  const [frame] = React.useState({
    rotate: position.rotate,
    translate: [position.left, position.top]
  });

  const updateState = (newPosition: StoryObject['position']) => {
    dispatch(
      editorSlice.actions.updateObject({
        id,
        position: newPosition
      })
    );
  };

  const handleSelectObject = (e: any) => {
    e.stopPropagation();
    dispatch(editorSlice.actions.selectObject(id));
  };

  const renderWidget = () => {
    switch (props.content.type) {
      case StoryObjectType.RECTANGLE:
        return <RectangleWidget opacities={opacities} params={props.content.style} />;
      case StoryObjectType.ELLIPSE:
        return <EllipseWidget opacities={opacities} params={props.content.style} />;
      case StoryObjectType.TEXT:
        return <TextWidgetControl params={props.content.style} />;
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

  const handleDrag = (e: any) => {
    updateState({
      left: e.beforeTranslate[0],
      top: e.beforeTranslate[1],
      width: e.width,
      height: e.height,
      rotate: e.beforeRotate
    });
  };

  const handleDragEnd = () => {
    dispatch(editorSlice.actions.setViewWidgetSettings(true));
  };

  const handleDragOrigin = (e: any) => {
    updateState({
      left: e.beforeTranslate[0],
      top: e.beforeTranslate[1],
      width: e.width,
      height: e.height,
      rotate: e.beforeRotate
    });
  };

  const handleDragOriginStart = (e: any) => {
    e.dragStart && e.dragStart.set([position.left, position.top]);
  };

  const handleDragStart = (e: any) => {
    e.set([position.left, position.top]);
    dispatch(editorSlice.actions.setViewWidgetSettings(false));
  };

  const handleRender = (e: any) => {
    e.target.style.width = `${position.width}px`;
    e.target.style.height = `${position.height}px`;
    e.target.style.left = `${position.left}px`;
    e.target.style.top = `${position.top}px`;
    e.target.style.transform = `rotate(${position.rotate}deg)`;
  };

  const handleResize = (e: any) => {
    updateState({
      ...position,
      left: e.drag.beforeTranslate[0],
      top: e.drag.beforeTranslate[1],
      width: e.width,
      height: e.height
    });
  };

  const handleResizeStart = (e: any) => {
    e.setOrigin(['%', '%']);
    e.dragStart && e.dragStart.set([position.left, position.top]);
  };

  const handleRotate = (e: any) => {
    updateState({
      ...position,
      rotate: e.rotate
    });
  };

  const handleRotateStart = (e: any) => {
    e.set(position.rotate);
  };

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions,jsx-a11y/click-events-have-key-events */}
      <div
        className={cn('storyObjectComponent', {
          storyObjectComponent_isSelected: isSelected
        })}
        ref={targetRef}
        style={{
          width: `${position.width}px`,
          height: `${position.height}px`,
          left: `${position.left}px`,
          top: `${position.top}px`,
          transform: `rotate(${position.rotate}deg)`
        }}
        onClick={handleSelectObject}
      >
        {renderWidget()}
      </div>
      <Moveable
        className={cn('storyObjectComponent__moveable', {
          storyObjectComponent__moveable_isSelected: isSelected
        })}
        draggable
        origin={false}
        padding={PADDING}
        renderDirections={RENDER_DIRECTIONS}
        resizable
        rotatable
        rotationPosition="top"
        target={targetRef}
        zoom={1}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        onDragOrigin={handleDragOrigin}
        onDragOriginStart={handleDragOriginStart}
        onDragStart={handleDragStart}
        onRender={handleRender}
        onResize={handleResize}
        onResizeStart={handleResizeStart}
        onRotate={handleRotate}
        onRotateStart={handleRotateStart}
      />
    </>
  );
};

export default StoryObjectComponent;
