import React from 'react';
import cn from 'classnames';
import Moveable from 'react-moveable';
import './WidgetFactory.scss';
import { useAppDispatch } from '@store';
import { WidgetType } from '@features';
import { getArrayOfNumbers } from '@utils';
import { storiesSlice } from '../../storiesSlice';
import { renderWidgetControl } from '../../utils';

interface Props extends WidgetType {
  isSelected: boolean;
}

const opacities: Array<string> = getArrayOfNumbers({
  length: 101,
  isStrings: true,
  postfix: '%'
});

const PADDING = { left: 6, top: 6, right: 6, bottom: 6 };
const RENDER_DIRECTIONS = ['nw', 'n', 'ne', 'w', 'e', 'sw', 's', 'se'];

const WidgetFactory = (props: Props) => {
  const dispatch = useAppDispatch();

  const targetRef = React.useRef(null);

  const { position, id, isSelected } = props;

  const updateState = (newPosition: WidgetType['position']) => {
    dispatch(
      storiesSlice.actions.updateStoryWidget({
        widgetId: id,
        widget: { position: newPosition }
      })
    );
  };

  const handleSelectObject = (e: any) => {
    e.stopPropagation();
    dispatch(storiesSlice.actions.selectStoryWidget(id));
  };

  const handleDrag = (e: any) => {
    updateState({
      x: e.beforeTranslate[0],
      y: e.beforeTranslate[1],
      width: e.width,
      height: e.height,
      rotate: e.beforeRotate
    });
  };

  const handleDragEnd = () => {
    dispatch(storiesSlice.actions.viewWidgetSettings(true));
  };

  const handleDragOrigin = (e: any) => {
    updateState({
      x: e.beforeTranslate[0],
      y: e.beforeTranslate[1],
      width: e.width,
      height: e.height,
      rotate: e.beforeRotate
    });
  };

  const handleDragOriginStart = (e: any) => {
    e.dragStart && e.dragStart.set([position.x, position.y]);
  };

  const handleDragStart = (e: any) => {
    e.set([position.x, position.y]);
    dispatch(storiesSlice.actions.viewWidgetSettings(false));
  };

  const handleRender = (e: any) => {
    e.target.style.width = `${position.width}px`;
    e.target.style.height = `${position.height}px`;
    e.target.style.left = `${position.x}px`;
    e.target.style.top = `${position.y}px`;
    e.target.style.transform = `rotate(${position.rotate}deg)`;
  };

  const handleResize = (e: any) => {
    updateState({
      ...position,
      x: e.drag.beforeTranslate[0],
      y: e.drag.beforeTranslate[1],
      width: e.width,
      height: e.height
    });
  };

  const handleResizeStart = (e: any) => {
    e.setOrigin(['%', '%']);
    e.dragStart && e.dragStart.set([position.x, position.y]);
  };

  const handleRotate = (e: any) => {
    updateState({
      ...position,
      rotate: e.rotate
    });
  };

  // const handleRotateStart = (e: any) => {
  //   // e.set(position.rotate);
  // };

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
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `rotate(${position.rotate}deg)`
        }}
        onClick={handleSelectObject}
      >
        {renderWidgetControl(props.content)}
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
        warpable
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
        // onRotateStart={handleRotateStart}
      />
    </>
  );
};

export default WidgetFactory;
